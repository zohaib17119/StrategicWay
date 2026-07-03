import { Fragment, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HiOutlineDocumentSearch } from "react-icons/hi";
import { GoCommentDiscussion } from "react-icons/go";
import { BiEdit } from "react-icons/bi";
import Styles from "./styles.module.scss";
import { Row, Col } from "react-bootstrap";
import Button from 'src/components/common/Button'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import QuillEditorComponent from 'src/components/QuillEditorComponent';
import { InlineMath, BlockMath } from 'react-katex';
import { FiRefreshCw, FiMaximize2, FiMinimize2, FiTrendingUp } from 'react-icons/fi';
import ProgressPanel from './components/ProgressPanel';
import { useAuth } from 'src/hooks/useAuth';


type TranscriptMessage = {
  messageId: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  createdAt: string | null;
};

type ContentSegment = {
  type: 'text' | 'inlineMath' | 'blockMath';
  value: string;
};

type TabsComponentProps = {
  lessons: any[];
  currentLessonIndex: number;
  onSelectLesson: (index: number) => void;
  courseDescription?: string;
  courseSummary?: string;
  transcriptMessages?: TranscriptMessage[];
  transcriptLoading?: boolean;
  onTranscriptRefresh?: () => void;
  courseId?: string | null;
  progressRefreshKey?: number;
  onResumeQuiz?: (lessonId: string | null, index: number) => void;
  CreateNotes?: (args: { lessonId: string; content: string }) => Promise<any>;
};

const ROLE_LABELS: Record<TranscriptMessage['role'], string> = {
  assistant: 'Booker',
  user: 'You',
  system: 'System',
};

function parseContentSegments(input: string): ContentSegment[] {
  if (!input) return [];

  const segments: ContentSegment[] = [];
  let buffer = '';

  const flushBuffer = () => {
    if (buffer) {
      segments.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  for (let index = 0; index < input.length;) {
    const nextTwo = input.slice(index, index + 2);

    if (input[index] === '\\' && input[index + 1] === '$') {
      buffer += '$';
      index += 2;
      continue;
    }

    if (nextTwo === '$$') {
      flushBuffer();
      const end = input.indexOf('$$', index + 2);
      if (end === -1) {
        buffer += input.slice(index);
        break;
      }

      const latex = input.slice(index + 2, end).trim();
      if (latex) {
        segments.push({ type: 'blockMath', value: latex });
      }
      index = end + 2;
      continue;
    }

    if (input[index] === '$') {
      flushBuffer();

      let cursor = index + 1;
      let closing = -1;

      while (cursor < input.length) {
        closing = input.indexOf('$', cursor);
        if (closing === -1) {
          break;
        }
        if (input[closing - 1] === '\\') {
          cursor = closing + 1;
          continue;
        }
        break;
      }

      if (closing === -1) {
        buffer += input.slice(index);
        break;
      }

      const latex = input.slice(index + 1, closing).trim();
      if (latex) {
        segments.push({ type: 'inlineMath', value: latex });
      }

      index = closing + 1;
      continue;
    }

    buffer += input[index];
    index += 1;
  }

  flushBuffer();
  return segments;
}

const TabsComponent = ({
  lessons,
  currentLessonIndex,
  onSelectLesson,
  courseDescription,
  courseSummary,
  transcriptMessages = [],
  transcriptLoading = false,
  onTranscriptRefresh,
  courseId,
  progressRefreshKey,
  onResumeQuiz,
  CreateNotes
}: TabsComponentProps) => {

  const lesson = lessons?.[currentLessonIndex];
  const { user, permission } = useAuth();
  const [NotesLoading, setNotesLoading] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);
  const [MyNotes, setMyNotes] = useState("");

  const currentLesson = useMemo(() => lessons[currentLessonIndex] ?? null, [lessons, currentLessonIndex]);
  const previousLesson = useMemo(() => (currentLessonIndex > 0 ? lessons[currentLessonIndex - 1] : null), [lessons, currentLessonIndex]);
  const nextLesson = useMemo(() => (currentLessonIndex < lessons.length - 1 ? lessons[currentLessonIndex + 1] : null), [lessons, currentLessonIndex]);

  const description = typeof currentLesson?.description === 'string' && currentLesson.description.trim().length
    ? currentLesson.description
    : "Lesson description is not available.";

  const courseOverview = typeof courseDescription === 'string' && courseDescription.trim().length
    ? courseDescription
    : typeof courseSummary === 'string' && courseSummary.trim().length
      ? courseSummary
      : "Course overview is not available.";

  const transcriptItems = useMemo(() => {
    if (!Array.isArray(transcriptMessages)) return [];

    return [...transcriptMessages].sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (aTime === bTime) {
        return a.messageId.localeCompare(b.messageId);
      }
      return aTime - bTime;
    });
  }, [transcriptMessages]);

  const formatTimestamp = useCallback((value: string | null) => {
    if (!value) return '';
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return parsed.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  }, []);

  const submitNotes = async () => {
    // Uncomment this validation - it's important!
    if (!MyNotes.trim()) {
      console.warn("Cannot save empty notes");
      return;
    }
    
    setNotesLoading(true);
    try {
      await CreateNotes({ lessonId: lesson?._id, content: MyNotes });
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save notes:", error);
      // Optionally show a toast here
    } finally {
      setNotesLoading(false);
    }
  };

  useEffect(() => {
    if (!lesson?._id || !user?._id) return;
    
    // Find the note created by current user that is not deleted
    const mynotes = lesson?.notes?.find(
      (note) => note?.createdBy === user?._id && !note?.isDeleted
    )?.content || "";
    

    console.log("Testing Check", lesson?.notes);
    setMyNotes(mynotes);
    setNotesSaved(false);
  }, [lesson?._id, lesson?.notes, user?._id]);
  
  const renderMessageContent = (message: TranscriptMessage) => {
    const segments = parseContentSegments(message.content);
    if (!segments.length) {
      return <span className={Styles.TranscriptTextSegment}>{message.content}</span>;
    }

    return segments.map((segment, idx) => {
      const segmentKey = `${message.messageId}-${segment.type}-${idx}`;
      if (segment.type === 'text') {
        const lines = segment.value.split(/\n/);
        return (
          <span key={segmentKey} className={Styles.TranscriptTextSegment}>
            {lines.map((line, lineIdx) => (
              <Fragment key={`${segmentKey}-line-${lineIdx}`}>
                {line}
                {lineIdx < lines.length - 1 ? <br /> : null}
              </Fragment>
            ))}
          </span>
        );
      }

      if (segment.type === 'inlineMath') {
        try {
          return (
            <span key={segmentKey} className={Styles.TranscriptMathInline}>
              <InlineMath math={segment.value} errorColor="#cc0000" />
            </span>
          );
        } catch (error) {
          console.error('Failed to render inline math segment', error);
          return (
            <code key={`${segmentKey}-error`} className={Styles.TranscriptMathError}>
              {segment.value}
            </code>
          );
        }
      }

      try {
        return (
          <div key={segmentKey} className={Styles.TranscriptMathBlock}>
            <BlockMath math={segment.value} errorColor="#cc0000" />
          </div>
        );
      } catch (error) {
        console.error('Failed to render block math segment', error);
        return (
          <code key={`${segmentKey}-error`} className={Styles.TranscriptMathError}>
            {segment.value}
          </code>
        );
      }
    });
  };

  const handlePreviousClick = () => {
    if (previousLesson) onSelectLesson(currentLessonIndex - 1);
  };

  const handleNextClick = () => {
    if (nextLesson) onSelectLesson(currentLessonIndex + 1);
  };

  const [transcriptExpanded, setTranscriptExpanded] = useState(false);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);

  const handleTranscriptToggle = useCallback(() => {
    setTranscriptExpanded((prev) => !prev);
  }, []);

  const renderRichText = useCallback((raw: string) => {
    if (!raw) {
      return <p className={Styles.OverviewFallback}>Content not available.</p>;
    }

    const segments = parseContentSegments(raw);
    if (!segments.length) {
      return <p className={Styles.OverviewParagraph}>{raw}</p>;
    }

    return (
      <p className={Styles.OverviewParagraph}>
        {segments.map((segment, idx) => {
          if (segment.type === 'text') {
            return (
              <Fragment key={`text-${idx}`}>
                {segment.value.split(/\n/).map((line, lineIdx) => (
                  <Fragment key={`text-${idx}-line-${lineIdx}`}>
                    {line}
                    {lineIdx < segment.value.split(/\n/).length - 1 ? <br /> : null}
                  </Fragment>
                ))}
              </Fragment>
            );
          }

          if (segment.type === 'inlineMath') {
            try {
              return (
                <span key={`inline-${idx}`} className={Styles.OverviewMathInline}>
                  <InlineMath math={segment.value} errorColor="#cc0000" />
                </span>
              );
            } catch (error) {
              console.error('Failed to render inline math in overview', error);
              return (
                <code key={`inline-${idx}-fallback`} className={Styles.OverviewMathError}>
                  {segment.value}
                </code>
              );
            }
          }

          try {
            return (
              <span key={`block-${idx}`} className={Styles.OverviewMathBlock}>
                <BlockMath math={segment.value} errorColor="#cc0000" />
              </span>
            );
          } catch (error) {
            console.error('Failed to render block math in overview', error);
            return (
              <code key={`block-${idx}-fallback`} className={Styles.OverviewMathError}>
                {segment.value}
              </code>
            );
          }
        })}
      </p>
    );
  }, []);

  useEffect(() => {
    if (!transcriptItems.length) return;
    const node = transcriptContainerRef.current;
    if (!node) return;

    requestAnimationFrame(() => {
      node.scrollTo({
        top: node.scrollHeight,
        behavior: transcriptExpanded ? 'smooth' : 'auto',
      });
    });
  }, [transcriptItems, transcriptExpanded]);

  return <div>
    <div className="tabsMainUser avatar">
      <ul className="nav menu nav-pills mb-2" id="pills-tab" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            className="nav-link m-sm-1 m-xl-3 active"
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
            className="nav-link m-sm-1 m-xl-1"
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
            className="nav-link m-sm-1 m-xl-1"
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
        <li className="nav-item" role="presentation">
          <button
            className="nav-link m-sm-1 m-xl-1"
            id="pills-progress-tab"
            data-bs-toggle="pill"
            data-bs-target="#pills-progress"
            type="button"
            role="tab"
            aria-controls="pills-progress"
            aria-selected="false"
          >
            <FiTrendingUp /> Progress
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
                <div className={Styles.OverviewCard}>
                  <header className={Styles.OverviewHeader}>
                    <h3 className={Styles.OverviewTitle}>Lesson Overview</h3>
                    <span className={Styles.OverviewTag}>Lesson {currentLessonIndex + 1}</span>
                  </header>
                  <div className={Styles.OverviewBody}>
                    {renderRichText(description)}
                  </div>

                  <div className={Styles.LessonNavigationWrapper}>
                    <button
                      type="button"
                      className={`${Styles.LessonNavButton} ${previousLesson ? '' : Styles.LessonNavButtonDisabled}`}
                      onClick={previousLesson ? handlePreviousClick : undefined}
                      disabled={!previousLesson}
                    >
                      <span className={Styles.LessonNavIcon}>
                        <FaArrowLeft />
                      </span>
                      <div className={Styles.LessonNavContent}>
                        <span className={Styles.LessonNavTitle}>Go to previous lesson</span>
                        <span className={Styles.LessonNavSubtitle}>
                          {previousLesson ? previousLesson.title ?? 'Untitled lesson' : 'You are on the first lesson.'}
                        </span>
                        <span className={Styles.LessonNavMeta}>
                          {previousLesson ? `Lesson ${currentLessonIndex}` : 'Start here and move forward.'}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      className={`${Styles.LessonNavButton} ${nextLesson ? '' : Styles.LessonNavButtonDisabled}`}
                      onClick={nextLesson ? handleNextClick : undefined}
                      disabled={!nextLesson}
                    >
                      <div className={Styles.LessonNavContent}>
                        <span className={Styles.LessonNavTitle}>Continue to next lesson</span>
                        <span className={Styles.LessonNavSubtitle}>
                          {nextLesson ? nextLesson.title ?? 'Untitled lesson' : 'Great job! This is the last lesson.'}
                        </span>
                        <span className={Styles.LessonNavMeta}>
                          {nextLesson ? `Lesson ${currentLessonIndex + 2}` : 'All lessons completed.'}
                        </span>
                      </div>
                      <span className={Styles.LessonNavIcon}>
                        <FaArrowRight />
                      </span>
                    </button>
                  </div>
                </div>
              </Col>
              <Col md={5}>
                <div className={Styles.SidePanelWrapper}>
                  <div className={Styles.OverviewCard}>
                    <header className={Styles.OverviewHeader}>
                      <h3 className={Styles.OverviewTitle}>Course Overview</h3>
                      <span className={Styles.OverviewTag}>Course</span>
                    </header>
                    <div className={Styles.OverviewBody}>
                      {renderRichText(courseOverview)}
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </div>

        <div className="tab-pane fade" id="pills-myNotes" role="tabpanel" aria-labelledby="pills-myNotes-tab">
          <QuillEditorComponent
            value={MyNotes}
            setValue={setMyNotes}
            placeholder="Enter your notes here..."
          />
          <div className="text-right mt-2 d-flex align-items-center justify-content-end gap-2">
            {notesSaved && (
              <span style={{ color: "green", fontSize: "14px" }}>
                ✓ Notes saved successfully
              </span>
            )}
            <Button
              label="Save Notes"
              onClick={submitNotes}
              isLoading={NotesLoading}
              disabled={NotesLoading}
            />
          </div>
        </div>

        <div className="tab-pane fade" id="pills-questionsAnswers" role="tabpanel" aria-labelledby="pills-questionsAnswers-tab" >
          <div
            ref={transcriptContainerRef}
            className={`${Styles.TranscriptMainWrapper} ${transcriptExpanded ? Styles.TranscriptMainWrapperExpanded : ''}`}
          >
            <div className={Styles.TranscriptHeader}>
              <span className={Styles.TranscriptHeading}>Session Transcript</span>
              <div className={Styles.TranscriptHeaderActions}>
                {typeof onTranscriptRefresh === 'function' ? (
                  <button
                    type="button"
                    className={Styles.TranscriptRefreshButton}
                    onClick={onTranscriptRefresh}
                    disabled={transcriptLoading}
                  >
                    <FiRefreshCw className={transcriptLoading ? Styles.TranscriptRefreshIconSpinning : ''} />
                    <span>{transcriptLoading ? 'Refreshing…' : 'Refresh'}</span>
                  </button>
                ) : null}
                <button
                  type="button"
                  className={Styles.TranscriptResizeButton}
                  onClick={handleTranscriptToggle}
                  aria-pressed={transcriptExpanded}
                  aria-label={transcriptExpanded ? 'Collapse transcript panel' : 'Expand transcript panel'}
                >
                  {transcriptExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
                  <span>{transcriptExpanded ? 'Collapse' : 'Expand'}</span>
                </button>
              </div>
            </div>

            {transcriptLoading ? (
              <div className={Styles.TranscriptStatus}>Loading transcript…</div>
            ) : transcriptItems.length === 0 ? (
              <div className={Styles.TranscriptStatus}>No conversations yet. Start a session to see the dialogue here.</div>
            ) : (
              <div className={Styles.TranscriptEntries}>
                {transcriptItems.map((message) => {
                  const label = ROLE_LABELS[message.role];
                  const timestamp = formatTimestamp(message.createdAt);
                  const roleClass =
                    message.role === 'assistant'
                      ? Styles.TranscriptEntryAssistant
                      : message.role === 'user'
                        ? Styles.TranscriptEntryUser
                        : Styles.TranscriptEntrySystem;

                  return (
                    <article key={message.messageId} className={`${Styles.TranscriptEntry} ${roleClass}`}>
                      <header className={Styles.TranscriptEntryHeader}>
                        <span className={Styles.TranscriptSpeaker}>{label}</span>
                        {timestamp ? (
                          <time className={Styles.TranscriptTimestamp} dateTime={message.createdAt ?? undefined}>
                            {timestamp}
                          </time>
                        ) : null}
                      </header>
                      <div className={Styles.TranscriptBubble}>{renderMessageContent(message)}</div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="tab-pane fade" id="pills-progress" role="tabpanel" aria-labelledby="pills-progress-tab" >
        <ProgressPanel
          courseId={courseId}
          lessons={lessons}
          currentLessonIndex={currentLessonIndex}
          onSelectLesson={onSelectLesson}
          onResumeQuiz={onResumeQuiz}
          refreshKey={progressRefreshKey}
        />
        </div>
      </div>
    </div>
  </div>
}

export default memo(TabsComponent)
