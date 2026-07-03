import React, { useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import Styles from './styles.module.scss';
import CourseProgressCard from './components/CourseProgressCard';
import RecommendedCourseCard from './components/RecommendedCourseCard';
import MessageCard from './components/MessageCard';
import SurveyCard from './components/SurveyCard';
import TutorSessionCard from './components/TutorSessionCard';
import CourseProgressCardSkeleton from 'src/components/SkeltonLoaders/CourseProgressCardSkeleton';
import RecommendedCourseCardSkeleton from 'src/components/SkeltonLoaders/RecommendedCourseCardSkeleton';
import TutorSessionCardSkeleton from 'src/components/SkeltonLoaders/TutorSessionCardSkeleton';
import SurveyCardSkeleton from 'src/components/SkeltonLoaders/SurveyCardSkeleton';
import lec1 from 'src/assets/lec-1.png';
import lec2 from 'src/assets/lec-2.png';
import lec3 from 'src/assets/lec-3.png';
import { LuBook, LuGraduationCap, LuMail } from 'react-icons/lu';
import { FiMessageSquare } from 'react-icons/fi';
import { PiClipboardText } from 'react-icons/pi';
import { useSelector } from 'react-redux';
import { RootState } from 'src/store';
import { useCourse } from 'src/hooks/form/useCourse';
import { useSurveyResponse } from 'src/hooks/form/useSurveyResponse';

const StudentHome: React.FC = () => {
  const navigate = useNavigate();
  const directMessageList = useSelector((state: RootState) => state.Chat.directConversationSideBar);
  const { getSurveyResponse, store: { surveyresponses, total, status }, updateSurveyResponse } = useSurveyResponse()
  const hasFetchedData = useRef(false)

  const { getRecommendedCourses, GetMyCourses, GetRelatedCourses, store: {recommendedCourses, myCourses, status: coursesStatus, myCourseStatus } } = useCourse(null)
  const hasFetchedCourses = useRef(false)
  console.log(recommendedCourses,"recommendedCourses")
  useEffect(() => {
    if (!hasFetchedData.current) {
      getSurveyResponse({ page: 1, limit: 2, query: "PENDING" })
      hasFetchedData.current = true
    }
  }, [getSurveyResponse])

  // Fetch my courses and recommended courses once
  useEffect(() => {
    if (!hasFetchedCourses.current) {
      GetMyCourses("", 1, false)
      getRecommendedCourses(`?page=1&limit=6`)
      // Get related courses without specific courseId since it's optional on backend
      hasFetchedCourses.current = true
    }
  }, [GetMyCourses, getRecommendedCourses, GetRelatedCourses])


  const tutorSessions = [
    {
      id: 1,
      title: 'Quadratic Equations - Problem Solving',
      date: 'Oct 15, 2025',
      duration: '45 min',
      status: 'AI-Tutor' as const,
    },
    {
      id: 2,
      title: 'Graph Analysis and Transformations',
      date: 'Oct 12, 2025',
      duration: '38 min',
      status: 'AI-Tutor' as const,
    },
    {
      id: 3,
      title: 'Polynomial Factoring Techniques',
      date: 'Oct 10, 2025',
      duration: '52 min',
      status: 'Advisor' as const,
    },
  ];

  return (
    <div className={Styles.courseProgressWrapper}>
      <Container fluid >

        {/* Main Content with Bootstrap Grid */}
        <Row>
          {/* Left Column - Main Content */}
          <Col xs={12} className="mb-4 px-0">
            {/* Courses in Progress */}
            <div className="mb-5">
              <div className={Styles.sectionHeaderWrapper}>
                <div>
                  <h2 className={Styles.sectionTitle}>
                    <span className={Styles.secIcon}><LuGraduationCap /></span> Courses in Progress
                  </h2>
                  <p className={Styles.sectionSubtext}>Continue where you left off</p>
                </div>
                <button className={Styles.viewAllButton} onClick={() => navigate('/learning-courses?courseType=PRIVATE')}>
                  View All
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <Row>
                {myCourseStatus === 'pending' ? (
                  [...Array(3)].map((_, index) => (
                    <Col key={index} xs={12} md={6} lg={4} className="mb-4">
                      <CourseProgressCardSkeleton />
                    </Col>
                  ))
                ) : myCourses && myCourses.length > 0 ? (
                  myCourses.slice(0, 3).map((course: any) => (
                    <Col key={course._id} xs={12} md={6} lg={4} className="mb-4">
                      <CourseProgressCard
                        title={course?.title}
                        instructor={course?.instructor?.name || 'Instructor'}
                        thumbnail={course?.thumbnail || lec1}
                        thumbnailEquation={course?.thumbnailEquation || "∫ x²dx = x³/3 + C"}
                        currentLesson={course?.doneLessons || 1}
                        totalLessons={course?.numberOfLessons || 0}
                        duration={`${course?.averageLessonDurationInMins ?? ''}m / ${course?.numberOfLessons ?? 0} lesson`}
                        completionPercentage={course?.percent || 0}
                        type={course?.type}
                        id={course._id}
                        progressPercentage={course?.percent}
                        status={course?.status}
                        resumeLessonId={course?.resumeLessonId}
                      />
                    </Col>
                  ))
                ) : (
                  <Col xs={12} className={"mb-4"}>
                    <div className={Styles.NotFound}>You do not have any course.</div>
                  </Col>
                )}
              </Row>
            </div>
          </Col>
          <Col xs={12} xl={8} className="mb-4">


            {/* Recommended Courses */}
            <div className="mb-5">
              <div className={Styles.sectionHeaderWrapper}>
                <div>
                  <h2 className={Styles.sectionTitle}>
                    <span className={Styles.secIcon}><LuBook /></span> Recommended Courses
                  </h2>
                </div>
                <button className={Styles.viewAllButton} onClick={() => navigate('/learning-courses?courseType=AI')}>
                  See More
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <Row>
                {coursesStatus === 'pending' ? (
                  [...Array(3)].map((_, index) => (
                    <Col key={index} xs={12} md={6} lg={4} className="mb-4">
                      <RecommendedCourseCardSkeleton />
                    </Col>
                  ))
                ) : recommendedCourses && recommendedCourses.length > 0 ? (
                  recommendedCourses.slice(0, 3).map((course: any) => (
                    <Col key={course._id} xs={12} md={6} lg={4} className="mb-4">
                      <RecommendedCourseCard
                        title={course?.title}
                        instructor={course?.instructor?.name || 'Instructor'}
                        instructorAvatar={course?.instructor?.image}
                        duration={`${course?.averageLessonDurationInMins ?? ''}m / ${course?.numberOfLessons ?? 0} lesson`}
                        lessons={course?.numberOfLessons|| 0}
                        thumbnail={course?.thumbnail || lec1}
                        category={course?.type}
                        type={course?.type}
                        id={course?._id}
                      />
                    </Col>
                  ))
                ) : (
                  <Col xs={12} className="mb-4">
                    <div className={Styles.NotFound}>No recommended courses found.</div>
                  </Col>
                )}
              </Row>
            </div>

            {/* Recent Tutor Sessions */}
            <div className="mb-4">
              <div className={Styles.sectionHeaderWrapper}>
                <div>
                  <h2 className={Styles.sectionTitle}>
                    <span className={Styles.secIcon}><LuGraduationCap /></span> Recent Tutor Sessions
                  </h2>
                </div>
                <button className={Styles.viewAllButton}>
                  View All
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className={Styles.tutorSessionsList}>
                {tutorSessions.length > 0 ? (
                  tutorSessions.map((session) => (
                    <TutorSessionCard
                      key={session.id}
                      title={session.title}
                      date={session.date}
                      duration={session.duration}
                      status={session.status}
                      onClick={() => { }}
                    />
                  ))
                ) : (
                  [...Array(3)].map((_, index) => (
                    <TutorSessionCardSkeleton key={index} />
                  ))
                )}
              </div>
            </div>
          </Col>

          {/* Right Column - Sidebar */}
          <Col xs={12} xl={4}>
            {/* Messages */}
            <div className={`${Styles.sideSection} mb-4`}>
              <div className={Styles.sideSectionHeader}>
                <h3 className={Styles.sideSectionTitle}>
                  <span className={Styles.secIcon}><FiMessageSquare /></span> Messages
                </h3>
              </div>
              <div className={Styles.messagesList}>
                {directMessageList?.length > 0 && directMessageList?.slice(0, 3)?.map((message) => {
                  return (
                    <MessageCard message={message} />
                  )
                })}
              </div>
            </div>

            {/* Surveys */}
            <div className={Styles.sideSection}>
              <div className={Styles.sideSectionHeader}>
                <h3 className={Styles.sideSectionTitle}>
                  <span className={Styles.secIcon}><PiClipboardText /></span> Surveys
                </h3>
                <button className={Styles.viewAllLink} onClick={() => navigate('/surveys')}>View All</button>
              </div>
              <div className={Styles.surveysList}>
                {status === 'pending' ? (
                  [...Array(3)].map((_, index) => (
                    <SurveyCardSkeleton key={index} />
                  ))
                ) : surveyresponses?.length > 0 ? (
                  surveyresponses?.slice(0, 3)?.map((survey) => (
                    <SurveyCard
                      key={survey.id}
                      survey={survey}
                    />
                  ))
                ) : (
                  <div className={Styles.noSurveysMessage}>
                    <p>No surveys found</p>
                  </div>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default StudentHome;
