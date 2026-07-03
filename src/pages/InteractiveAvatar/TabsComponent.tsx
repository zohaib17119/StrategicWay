import React, { useEffect, useMemo, useState } from 'react'
import { HiOutlineDocumentSearch } from "react-icons/hi";
import { GoCommentDiscussion } from "react-icons/go";
import { BiEdit } from "react-icons/bi";
import { AiOutlineEye } from 'react-icons/ai';
import Styles from "./styles.module.scss";
import { Row, Col } from "react-bootstrap";
import Button from 'src/components/common/Button'
import QuillEditorComponent from "src/components/QuillEditorComponent";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const TabsComponent = ({
  course,
  changeLessonHandler,
  posterImage,
  lessonIndex,
  CreateNotes,
  scriptSections = [],
  runningScriptIndex = -1,
  onSelectScriptSection,
  onOpenEquations,
}: {
  course: any;
  changeLessonHandler: (lesson: any) => void;
  posterImage?: string;
  lessonIndex: number;
  CreateNotes: (payload: { lessonId: string; content: string }) => Promise<any> | void;
  scriptSections?: Array<{ title?: string; paragraph?: string; _id?: string }>;
  runningScriptIndex?: number;
  onSelectScriptSection?: (index: number) => void | Promise<void>;
  onOpenEquations?: (lessonIndex: number, paragraphIndex: number) => void;
}) => {
  const safeInitialLessonIndex = typeof lessonIndex === 'number' && lessonIndex >= 0 ? lessonIndex : 0;
  const [NotesLoading, setNotesLoading] = useState(false);
  const [notesValue, setNotesValue] = useState("");
  const [currentLessonIndex, setCurrentLessonIndex] = useState(safeInitialLessonIndex);


  // ---- Safe helpers
  const lessons = course?.lessons ?? [];
  const totalLessons = lessons.length;
  const currentLesson = lessons[currentLessonIndex] || null;
  const firstLessonNote = currentLesson?.notes?.[0];
  const hasPreviousLesson = currentLessonIndex > 0;
  const hasNextLesson = currentLessonIndex < totalLessons - 1;
  const previousLesson = useMemo(() => (hasPreviousLesson ? lessons[currentLessonIndex - 1] : null), [hasPreviousLesson, lessons, currentLessonIndex]);
  const nextLesson = useMemo(() => (hasNextLesson ? lessons[currentLessonIndex + 1] : null), [hasNextLesson, lessons, currentLessonIndex]);

  useEffect(() => {
    if (typeof lessonIndex === 'number' && lessonIndex >= 0 && lessonIndex < totalLessons) {
      setCurrentLessonIndex((prev) => (prev === lessonIndex ? prev : lessonIndex));
    }
  }, [lessonIndex, totalLessons]);


  const submitNotes = async () => {
    setNotesLoading(true);
    try {
      await CreateNotes({
        lessonId: currentLesson?._id,
        content: notesValue
      })
      setNotesLoading(false);
    } catch (error) {
      console.log(error, "error")
      setNotesLoading(false);
    }
  };

  useEffect(() => {
    if (firstLessonNote?._id) {
      setNotesValue(firstLessonNote.content ?? "");
    } else {
      setNotesValue("");
    }
  }, [firstLessonNote?._id, firstLessonNote?.content]);


  const navigateToLesson = (index: number) => {
    if (!Array.isArray(lessons) || index < 0 || index >= lessons.length) {
      return;
    }

    setCurrentLessonIndex(index);
    changeLessonHandler?.(lessons[index]);
  };

  const transcriptList = useMemo(() => (Array.isArray(scriptSections) ? scriptSections : []), [scriptSections]);
  const normalizedActiveIndex = useMemo(() => {
    if (!transcriptList.length) return -1;
    if (typeof runningScriptIndex !== 'number' || Number.isNaN(runningScriptIndex)) return -1;
    if (runningScriptIndex < 0) return -1;
    if (runningScriptIndex >= transcriptList.length) return transcriptList.length - 1;
    return runningScriptIndex;
  }, [runningScriptIndex, transcriptList]);

  return (
    <>
      <div>
        <div className="tabsMainUser avatar">
          <ul className="nav menu nav-pills mb-3" id="pills-tab" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                className="nav-link active"
                id="pills-overview-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-overview"
                type="button"
                role="tab"
                aria-controls="pills-overview"
                aria-selected="true"
              >
                <HiOutlineDocumentSearch /> Overview
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-myNotes-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-myNotes"
                type="button"
                role="tab"
                aria-controls="pills-myNotes"
                aria-selected="false"
              >
                <BiEdit /> My Notes
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-questionsAnswers-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-questionsAnswers"
                type="button"
                role="tab"
                aria-controls="pills-questionsAnswers"
                aria-selected="false"
              >
                <GoCommentDiscussion /> Transcript
              </button>
            </li>
          </ul>

          <div className="tab-content" id="pills-tabContent">
            <div
              className="tab-pane fade show active"
              id="pills-overview"
              role="tabpanel"
              aria-labelledby="pills-overview-tab"
            >
              <div>
                <Row className={Styles.learningCreatTxt}>
                  <Col md={7}>
                    <div>
                      <div className={Styles.DescriptionHeading}>Description</div>
                      <div className={Styles.CourseDetailHeading}>Lesson Detail:</div>
                      <div className={Styles.CourseDescription}>{currentLesson?.description ?? course?.description}</div>
                    </div>
                  </Col>
                  <Col md={5}>
                    <div>
                      <div className={Styles.LessonNavigationWrapper}>
                        <div className={Styles.LessonNavCard}>
                          <div
                            className={`${Styles.LessonNavSection} ${previousLesson ? Styles.LessonNavSectionClickable : ''}`}
                            onClick={() => {
                              if (previousLesson) navigateToLesson(currentLessonIndex - 1);
                            }}
                          >
                            <div className={Styles.LessonNavLabel}>
                              <FaArrowLeft /> Previous Lesson
                            </div>
                            {previousLesson ? (
                              <div>
                                <div className={Styles.NextLessonImage}>
                                  <img fetchPriority="high" decoding="async"src={previousLesson?.thumbnail ?? posterImage} alt={previousLesson?.title || 'Previous lesson'} />
                                </div>
                                <div className={Styles.CourseNextPartHeading}>Lesson {currentLessonIndex}: {previousLesson?.title}</div>
                              </div>
                            ) : (
                              <div className={Styles.CourseNextPartHeading}>No previous lesson</div>
                            )}
                          </div>

                          <div className={Styles.LessonNavDivider} />

                          <div
                            className={`${Styles.LessonNavSection} ${nextLesson ? Styles.LessonNavSectionClickable : ''}`}
                            onClick={() => {
                              if (nextLesson) navigateToLesson(currentLessonIndex + 1);
                            }}
                          >
                            <div className={Styles.LessonNavLabel}>
                              Next Lesson <FaArrowRight />
                            </div>
                            {nextLesson ? (
                              <div>
                                <div className={Styles.NextLessonImage}>
                                  <img fetchPriority="high" decoding="async"src={nextLesson?.thumbnail ?? posterImage} alt={nextLesson?.title || 'Next lesson'} />
                                </div>
                                <div className={Styles.CourseNextPartHeading}>Lesson {currentLessonIndex + 2}: {nextLesson?.title}</div>
                              </div>
                            ) : (
                              <div className={Styles.CourseNextPartHeading}>No next lesson</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>

            <div className="tab-pane fade" id="pills-myNotes" role="tabpanel" aria-labelledby="pills-myNotes-tab" >
              <QuillEditorComponent
                value={notesValue}
                setValue={setNotesValue}
                placeholder="Notes Value"
              />
              <div className="text-right mt-2">
                <Button
                  label="Save Notes"
                  onClick={submitNotes}
                  isLoading={NotesLoading}
                  disabled={NotesLoading}
                />
              </div>
            </div>

            <div className="tab-pane fade" id="pills-questionsAnswers" role="tabpanel" aria-labelledby="pills-questionsAnswers-tab" >
              <div className={Styles.TranscriptMainWrapper}>
                {transcriptList.length ? (
                  <div className={Styles.TranscriptList}>
                    {transcriptList.map((section:any, index:any) => {
                      const key = section?._id ?? `${index}-${section?.title ?? 'section'}`;
                      const isActive = index === normalizedActiveIndex;
                      const handleTranscriptClick = () => {
                          console.log('index....', index)
                          onSelectScriptSection(index);
                      };
                      const hasEquations = Array.isArray(section?.equations) && section.equations.length > 0;
                      return (
                        <div
                          key={key}
                          className={`${Styles.TranscriptItem} ${isActive ? Styles.TranscriptItemActive : ''}`}
                          onClick={handleTranscriptClick}
                          role="button"
                          tabIndex={0}
                        >
                          <div className={Styles.TranscriptNumber}>{index + 1}</div>
                          <div className={Styles.TranscriptContent}>
                            {section?.title ? (
                              <div className={Styles.TranscriptTitle}>{section.title}</div>
                            ) : null}
                            <div className={Styles.TranscriptParagraph}>{section?.paragraph ?? '—'}</div>
                          </div>
                          <div className={Styles.TranscriptActions}>
                            <button
                              type="button"
                              className={Styles.TranscriptEyeButton}
                              disabled={!hasEquations}
                              aria-label="View equations"
                            >
                              <AiOutlineEye />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className={Styles.TranscriptEmpty}>Transcript not available for this lesson.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TabsComponent
