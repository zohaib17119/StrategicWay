import { useEffect, useMemo, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import TitleAndShare from "./TitleAndShare";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
import { InteractiveAvatar as InteractiveAvatarList } from '../GeneratingLessonsAndScripts/avatarList'
import instance from "src/Services/http.service";
import { useCourse } from "src/hooks/form/useCourse";
import Loading from "src/components/Loading";
import { useAuth } from "src/hooks/useAuth";
import { EquationModal } from "./EquationModal";

type QAState = 'idle' | 'listening' | 'answering';

const InteractiveAvatar = () => {

  const [param] = useSearchParams();
  const courseId = param.get("id");

  const [stream, setStream] = useState<MediaStream | null>(null);
  const avatar = useRef<any>(null);
  const mediaStream = useRef<HTMLVideoElement | null>(null);
  const [initialized, setInitialized] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const scriptIndexRef = useRef(0);
  const lessonIndexRef = useRef(0);
  const startQnARef = useRef(false);
  const qaStateRef = useRef<QAState>('idle');
  const courseRef = useRef<any>(null);
  const initialViewLoggedRef = useRef(false);
  const isScriptBoolRef = useRef(false);
  const currentParagraphIndexRef = useRef(0);
  const suspendAutoAdvanceRef = useRef(false);
  const [currentLessonTitle, setCurrentLessonTitle] = useState('');
  const [lessonStats, setLessonStats] = useState<Record<string, { views: number }>>({});
  const [showResumeButton, setShowResumeButton] = useState(false);
  const [displayScriptIndex, setDisplayScriptIndex] = useState(-1);
  const [equationModalState, setEquationModalState] = useState({ visible: false, lessonIndex: 0, paragraphIndex: 0, equationIndex: 0 });
  const { ThemeSettings } = useAuth();
  const speakingRef = useRef<Promise<void> | null>(null);

  const { store: { course, status }, AddLessonExpression, addView, CreateNotes, getCourse , addProgressView} = useCourse(courseId);

  console.log(course?.lessons , "course?.lessonsharis")
  console.log(courseId , "courseIdharis")
  console.log(lessonIndexRef.current , "lessonIndexRef.currentharis")

  const viewProgress = () => {
    console.log('view added..')
    // hook for tracking when learners reach the second paragraph of a lesson
    addView({ courseId: courseId, lessonId: course?.lessons[lessonIndexRef?.current]?._id })
  };

  const completionProgress = () => {
    console.log('complete course')
    // hook for tracking when learners finish a lesson
    addProgressView({ courseId: courseId, lessonId: course?.lessons[lessonIndexRef?.current]?._id })
  };

  useEffect(() => {
    if (course) {
      courseRef.current = course;
      const initialIndex = lessonIndexRef.current;
      setActiveLessonIndex(initialIndex);
    }
  }, [course]);
  useEffect(() => {
    if (course?.lessons) {
      const next: Record<string, { views: number }> = {};
      course.lessons.forEach((lesson: any) => {
        next[lesson._id] = { views: lesson.viewCount ?? 0 };
      });
      setLessonStats(next);
    } else {
      setLessonStats({});
    }
  }, [course?._id, course?.lessons]);


  useEffect(() => {
    initialViewLoggedRef.current = false;
  }, [courseId]);

  useEffect(() => {
    scriptIndexRef.current = 0;
    lessonIndexRef.current = 0;
    startQnARef.current = false;
    qaStateRef.current = 'idle';
    isScriptBoolRef.current = false;
    setCurrentLessonTitle('')
    setShowResumeButton(false);
    setDisplayScriptIndex(-1);
    currentParagraphIndexRef.current = 0;
    suspendAutoAdvanceRef.current = false;
  }, [courseId]);


  const hasPendingScript = (paragraphIndex = scriptIndexRef.current) => {
    const lessons = courseRef.current?.lessons;
    if (!Array.isArray(lessons) || lessons.length === 0) return false;
    const currentLesson = lessons[lessonIndexRef.current];
    if (!Array.isArray(currentLesson?.script) || currentLesson.script.length === 0) return false;
    return paragraphIndex >= 0 && paragraphIndex < currentLesson.script.length;
  };

  // \*\* Memoized derived data \*\*
  const posterImage = useMemo(() => InteractiveAvatarList.find((item: any) => item?.pose_id === course?.avatarId)?.normal_preview, [course?.avatarId]);

  async function startSession() {
    setSessionLoading(true);
    if (course?.lessons?.length > 0) {
      try {
        const tokenResp = await instance.get('/heygen/fetchAccesToken');
        const token = tokenResp?.data?.data;
        avatar.current = new StreamingAvatar({ token });
        qaStateRef.current = 'idle';
        startQnARef.current = false;
        currentParagraphIndexRef.current = scriptIndexRef.current;
        suspendAutoAdvanceRef.current = false;
        setEquationModalState((prev) => ({ ...prev, visible: false }));

        avatar.current.on(StreamingEvents.USER_START, async () => {
          suspendAutoAdvanceRef.current = true;
          scriptIndexRef.current = currentParagraphIndexRef.current;
          qaStateRef.current = 'listening';
          startQnARef.current = true;
          isScriptBoolRef.current = false;
          setShowResumeButton(true);
          try {
            await avatar.current?.interrupt();
          } catch (interruptError) {
            console.warn('Failed to interrupt avatar during user start', interruptError);
          }
        });

        avatar.current.on(StreamingEvents.USER_STOP, () => {
          if (qaStateRef.current !== 'idle') {
            qaStateRef.current = 'answering';
          }
        });

        avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, () => {
          if (qaStateRef.current === 'listening') {
            return;
          }

          if (qaStateRef.current === 'answering') {
            qaStateRef.current = 'idle';
            startQnARef.current = false;
            setShowResumeButton(false);
            if (hasPendingScript()) {
              void speakParagraphAtIndex(scriptIndexRef.current, { interrupt: false });
            }
            return;
          }

          if (!isScriptBoolRef.current) {
            return;
          }

          isScriptBoolRef.current = false;

          if (suspendAutoAdvanceRef.current) {
            suspendAutoAdvanceRef.current = false;
            return;
          }

          const lessons = courseRef.current?.lessons ?? [];
          if (!lessons.length) return;

          const currentLesson = lessons[lessonIndexRef.current];
          if (!Array.isArray(currentLesson?.script) || currentLesson.script.length === 0) return;

          if (scriptIndexRef.current < currentLesson.script.length - 1) {
            const nextIndex = scriptIndexRef.current + 1;
            scriptIndexRef.current = nextIndex;
            void speakParagraphAtIndex(nextIndex, { interrupt: false });
            return;
          }

          completionProgress();
          if (lessonIndexRef.current < lessons.length - 1) {
            lessonIndexRef.current += 1;
            scriptIndexRef.current = 0;
            setActiveLessonIndex(lessonIndexRef.current);
            void speakParagraphAtIndex(0, { interrupt: false });
          }
        });

        avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
          setSessionLoading(false);
          setInitialized(false);
        });

        avatar.current.on(StreamingEvents.STREAM_READY, (event: any) => {
          setStream(event.detail);
          if (hasPendingScript()) {
            void speakParagraphAtIndex(scriptIndexRef.current, { interrupt: false });
          }
        });

        await avatar.current.createStartAvatar({
          quality: AvatarQuality.Medium,
          avatarName: course.avatarId,
          knowledgeId: ThemeSettings?.tutor_ai?.tutor_ai_knowledgebase_id ?? '75478047e64745dda774d860ea710379',
          activityIdleTimeout: 1000
        });

        await avatar.current.startVoiceChat({ useSilencePrompt: true });
        setInitialized(true);
      } catch (error) {
        console.error('startSession error', error);
        setInitialized(false);
      } finally {
        setSessionLoading(false);
      }
    } else {
      setSessionLoading(false);
    }
  }

  const recordLessonView = async (lessonId?: string) => {
    if (!courseId || !lessonId) return;
    try {
      await addView({ courseId, lessonId });
      setLessonStats((prev) => {
        const prevViews = prev[lessonId]?.views;
        if (prevViews !== undefined) {
          return { ...prev, [lessonId]: { views: prevViews + 1 } };
        }
        const lessonFromCourse = courseRef.current?.lessons?.find((l: any) => l._id === lessonId);
        const baseViews = lessonFromCourse?.viewCount ?? 0;
        return { ...prev, [lessonId]: { views: baseViews + 1 } };
      });
      const lessonFromCourse = courseRef.current?.lessons?.find((l: any) => l._id === lessonId);
      if (lessonFromCourse) {
        lessonFromCourse.viewCount = (lessonFromCourse.viewCount ?? 0) + 1;
      }
    } catch (error) {
      console.error('Failed to add lesson view', error);
    }
  };

  const speakParagraphAtIndex = async (
    paragraphIndex: number,
    options: { interrupt?: boolean; reopenEquation?: boolean } = {}
  ): Promise<void> => {
    if (!avatar.current) return;
    if (!hasPendingScript(paragraphIndex)) return;

    const lessons = courseRef.current?.lessons ?? [];
    const currentLesson = lessons[lessonIndexRef.current];
    if (!currentLesson) return;

    const section = currentLesson.script?.[paragraphIndex];
    if (!section?.paragraph) return;

    if (options.interrupt) {
      suspendAutoAdvanceRef.current = true;
      try {
        await avatar.current.interrupt();
      } catch (interruptError) {
        console.warn('Failed to interrupt before switching paragraph', interruptError);
      }
    }

    scriptIndexRef.current = paragraphIndex;
    currentParagraphIndexRef.current = paragraphIndex;
    qaStateRef.current = 'idle';
    startQnARef.current = false;
    isScriptBoolRef.current = true;
    setShowResumeButton(false);

    setCurrentLessonTitle(currentLesson.title ?? '');
    setDisplayScriptIndex(paragraphIndex);

    if (options.reopenEquation ?? true) {
      showEquationModalForParagraph(lessonIndexRef.current, paragraphIndex);
    }

    if (paragraphIndex === 1) {
      viewProgress();
    }

    const speakPromise = avatar.current.speak({ text: section.paragraph, task_type: TaskType.REPEAT, taskMode: TaskMode.SYNC });
    speakingRef.current = speakPromise;
    try {
      await speakPromise;
    } catch (error) {
      if (!startQnARef.current) {
        console.error('speakParagraphAtIndex error', error);
      }
    } finally {
      if (speakingRef.current === speakPromise) {
        speakingRef.current = null;
      }
    }
  };

  const handleSelectScriptSection = async (sectionIndex: number) => {
    if (!hasPendingScript(sectionIndex)) return;

    setEquationModalState((prev) => ({ ...prev, visible: false, equationIndex: 0 }));

    if (!initialized || !avatar.current) {
      const lessons = courseRef.current?.lessons ?? [];
      const lesson = lessons[lessonIndexRef.current];
      const section = lesson?.script?.[sectionIndex];
      if (!lesson || !section) return;
      scriptIndexRef.current = sectionIndex;
      currentParagraphIndexRef.current = sectionIndex;
      setCurrentLessonTitle(lesson.title ?? '');
      setDisplayScriptIndex(sectionIndex);
      return;
    }

    try {
      await speakParagraphAtIndex(sectionIndex, { interrupt: true });
    } catch (error) {
      console.error('Failed to speak selected section', error);
    }
  };

  const getEquationsForParagraph = (lessonIdx: number, paragraphIdx: number) => {
    const lessons = courseRef.current?.lessons ?? [];
    const lesson = lessons[lessonIdx];
    const section = lesson?.script?.[paragraphIdx];
    return Array.isArray(section?.equations) ? section!.equations : [];
  };

  const showEquationModalForParagraph = (lessonIdx: number, paragraphIdx: number, force = false) => {
    const equations = getEquationsForParagraph(lessonIdx, paragraphIdx);
    if (!force && equations.length === 0) {
      setEquationModalState((prev) => ({
        ...prev,
        visible: false,
        lessonIndex: lessonIdx,
        paragraphIndex: paragraphIdx,
        equationIndex: 0,
      }));
      } else {
    setEquationModalState({
      visible: true,
      lessonIndex: lessonIdx,
      paragraphIndex: paragraphIdx,
      equationIndex: 0,
    });
    }
    return equations;
  };

  const openEquationsForParagraph = (lessonIdx: number, paragraphIdx: number) => {
    showEquationModalForParagraph(lessonIdx, paragraphIdx, true);
  };

  const closeEquationModal = () => {
    setEquationModalState((prev) => ({ ...prev, visible: false }));
  };

  const goToNextEquation = () => {
    setEquationModalState((prev) => {
      const equations = getEquationsForParagraph(prev.lessonIndex, prev.paragraphIndex);
      const nextIndex = Math.min(prev.equationIndex + 1, Math.max(equations.length - 1, 0));
      if (nextIndex === prev.equationIndex) return prev;
      return { ...prev, equationIndex: nextIndex };
    });
  };

  const goToPreviousEquation = () => {
    setEquationModalState((prev) => {
      const prevIndex = Math.max(prev.equationIndex - 1, 0);
      if (prevIndex === prev.equationIndex) return prev;
      return { ...prev, equationIndex: prevIndex };
    });
  };

  async function stop(isError: any) {
    if (!avatar.current) return;
    if (!isError) {
      try {
        await avatar.current.stopAvatar();
      } catch (err) {
        console.log(err);
      } finally {
        scriptIndexRef.current = 0;
        lessonIndexRef.current = 0;
        setCurrentLessonTitle('');
        setStream(null);
        if (mediaStream.current) mediaStream.current.srcObject = null;
        qaStateRef.current = 'idle';
        startQnARef.current = false;
        isScriptBoolRef.current = false;
        setShowResumeButton(false);
        setDisplayScriptIndex(-1);
        currentParagraphIndexRef.current = 0;
        suspendAutoAdvanceRef.current = false;
        setEquationModalState((prev) => ({ ...prev, visible: false }));
        speakingRef.current = null;
      }
    } else {
      setTimeout(() => {
      }, 5000);
    }
  }

  const changeLessonHandler = async (lesson: any) => {
    const idx = course?.lessons?.findIndex((item: any) => item._id === lesson._id) ?? -1;
    if (idx < 0) return;
    lessonIndexRef.current = idx;
    scriptIndexRef.current = 0;
    currentParagraphIndexRef.current = 0;
    qaStateRef.current = 'idle';
    startQnARef.current = false;
    isScriptBoolRef.current = false;
    setActiveLessonIndex(idx);
    setShowResumeButton(false);
    setEquationModalState((prev) => ({ ...prev, visible: false }));

    const lessons = courseRef.current?.lessons ?? [];
    const currentLesson = lessons[lessonIndexRef.current];
    const firstSection = currentLesson?.script?.[0];
    setCurrentLessonTitle(currentLesson?.title ?? '');
    setDisplayScriptIndex(firstSection ? 0 : -1);

    if (initialized && firstSection?.paragraph) {
      try {
        await speakParagraphAtIndex(0, { interrupt: true });
      } catch (error) {
        console.error('Error speaking first section after lesson change', error);
      }
    }
  }

  const continueLesson = async () => {
    if (!initialized) return;
    startQnARef.current = false;
    qaStateRef.current = 'idle';
    isScriptBoolRef.current = false;
    setShowResumeButton(false);
    setEquationModalState((prev) => ({ ...prev, visible: false }));
    const resumeIndex = currentParagraphIndexRef.current;
    if (hasPendingScript(resumeIndex)) {
      try {
        await speakParagraphAtIndex(resumeIndex, { interrupt: true });
      } catch (error) {
        console.error('Failed to resume lesson', error);
      }
    }
  }

  useEffect(() => {
    if (stream && mediaStream.current) {
      mediaStream.current.srcObject = stream;
      mediaStream.current.onloadedmetadata = () => {
        mediaStream.current!.play();
        setSessionLoading(false);
      };
    }
  }, [stream]);

  useEffect(() => {
    if (initialViewLoggedRef.current) return;
    if (courseId && course?.lessons?.length && course?._id) {
      const firstLessonId = course.lessons[0]?._id;
      if (firstLessonId) {
        initialViewLoggedRef.current = true;
      }
    }
  }, [courseId, course?._id, course?.lessons?.length]);

  const lessonIndex = lessonIndexRef.current;
  const lessonTitle = currentLessonTitle;
  const activeLesson = course?.lessons?.[activeLessonIndex];
  const activeScriptSections = Array.isArray(activeLesson?.script) ? activeLesson.script : [];
  const highlightedScriptIndex = activeScriptSections.length > 0 && displayScriptIndex >= 0
    ? Math.min(displayScriptIndex, activeScriptSections.length - 1)
    : -1;
  const modalEquations = useMemo(() => (
    getEquationsForParagraph(equationModalState.lessonIndex, equationModalState.paragraphIndex)
  ), [equationModalState.lessonIndex, equationModalState.paragraphIndex, course?.lessons]);
  const modalEquationIndex = Math.min(equationModalState.equationIndex, Math.max(modalEquations.length - 1, 0));
  
  return (
    <>
      <Loading
        loaderContainerClass=""
        loaderWrapperClass=""
        loaded={status === "pending" ? false : true}
      >
        <div className={Styles.InteractiveAvatarMainWrapper}>
          <h5>COURSE</h5>
          <Heading label={course?.title ?? 'Course Title Loading...'} variant="heading1" customClasses="my-3 mx-2" />
          <div className="learningModule_beforeBorder">
            <div className={Styles.learningCreate}>
              <Row>
                <Col md={12}>
                  <VideoStreamingComponent
                    mediaStream={mediaStream}
                    stream={stream}
                    initialized={initialized}
                    stop={stop}
                    sessionLoading={sessionLoading}
                    startSession={startSession}
                    lessonIndex={lessonIndex}
                    lessonTitle={lessonTitle}
                    posterImage={posterImage}
                    showResumeButton={showResumeButton}
                    onResumeLesson={continueLesson}
                  />
                  <TitleAndShare
                    course={course}
                    lessonIndex={activeLessonIndex}
                    AddLessonExpression={AddLessonExpression}
                    lessonOverrides={lessonStats}
                  />
                  <TabsComponent
                    course={course}
                    lessonIndex={activeLessonIndex}
                    changeLessonHandler={changeLessonHandler}
                    posterImage={posterImage}
                    CreateNotes={CreateNotes}
                    scriptSections={activeScriptSections}
                    runningScriptIndex={highlightedScriptIndex}
                    onSelectScriptSection={handleSelectScriptSection}
                    onOpenEquations={openEquationsForParagraph}
                  />
                </Col>
              </Row>
            </div>
          </div>
          <EquationModal
            show={equationModalState.visible}
            onHide={closeEquationModal}
            equations={modalEquations}
            currentIndex={modalEquationIndex}
            onNext={goToNextEquation}
            onPrev={goToPreviousEquation}
          />
        </div>
      </Loading>
    </>
  );
};

export default InteractiveAvatar;
