import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import CreatedModules from "src/pages/CourseDetailCard";
import { useCourse } from "src/hooks/form/useCourse";
import { useSearchParams } from "react-router-dom";
import Heading from "src/components/common/Heading";
import { Tab, Tabs } from 'react-bootstrap'
import { useInfiniteScroll } from "src/hooks/useInfiniteScroll";

const MyCourse = () => {
  const [param, setParam] = useSearchParams()
  const courseType = param.get('courseType') || "ALL"
  const { getCourses, GetMyCourses, getRecommendedCourses, store: { courses, myCourses, status, myCourseStatus, myCoursesPage, myCoursesHasMore, recommendedCourses } } = useCourse(null)
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const loadMoreMyCourses = async () => {
    if (isLoadingMore || !myCoursesHasMore || courseType !== "PRIVATE") return;
    
    setIsLoadingMore(true);
    try {
      await GetMyCourses("", myCoursesPage + 1, true);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useInfiniteScroll({
    hasMore: courseType === "PRIVATE" ? myCoursesHasMore : false,
    isLoading: isLoadingMore || myCourseStatus === "pending",
    onLoadMore: loadMoreMyCourses,
  });

  useEffect(() => {
    if (courseType === "PRIVATE") {
      GetMyCourses("", 1, false);
    } else if (courseType === "AI") {
      getRecommendedCourses();
    } else {
      getCourses(`?page=${1}&limit=${10}&includeInstructor=${true}&type=${courseType === "ALL" ? "" : courseType}&searchText=${""}&learningCategoryId=${""}`);
    }
  }, [courseType]);

  return (
    <>
      <div className="mt-0 mb-4">
        <Heading label={"Courses"} variant="heading1" className="graphik-medium" />
      </div>
      <Tabs
        defaultActiveKey={"ALL"}
        transition={false}
        activeKey={courseType}
        className="LearningCourse-Navigation-Tabs"
        onSelect={(key) => setParam({ courseType: key })}
      >
        <Tab eventKey="ALL" title="All" >
          <div className={Styles.CourseMainWrapper}>
            {status === "pending" ? <div className={Styles.NotFound}>Loading...</div> : courses && courses?.length > 0 ? courses?.filter(course => !course.isArchive)?.map((course) => {
              return (
                <CreatedModules
                  key={course?._id}
                  title={course?.title}
                  description={course?.description}
                  thumbnailEquation={course?.thumbnailEquation}
                  thumbnail={course?.thumbnail}
                  instructorImage={course?.instructor?.image}
                  instructorName={course.instructor?.name}
                  duration={course?.totalDurationInMins}
                  type={course?.type}
                  id={course._id}
                  progressPercentage={course?.percent || course?.progressPercentage || 0}
                  status={course?.status}
                  resumeLessonId={course?.resumeLessonId}
                />
              )
            }) : <div className={Styles.NotFound}>You do not have any course.</div>}
          </div>

        </Tab>
        <Tab eventKey="PRIVATE" title="My Courses" >
          <div className={Styles.CourseMainWrapper}>
            {myCourseStatus === "pending" && myCourses.length === 0 ? (
              <div className={Styles.NotFound}>Loading...</div>
            ) : (
              <>
                {myCourses && myCourses?.length > 0 ? myCourses?.filter(course => !course?.isArchive)?.map((course) => {
                  return (
                    <CreatedModules
                      key={course?._id}
                      title={course?.title}
                      description={course?.description}
                      thumbnailEquation={course?.thumbnailEquation}
                      thumbnail={course?.thumbnail}
                      instructorImage={course?.instructor?.image}
                      instructorName={course.instructor?.name}
                      duration={course?.totalDurationInMins}
                      type={course?.type}
                      id={course._id}
                      progressPercentage={course?.percent || course?.progressPercentage || 0}
                      status={course?.status}
                      resumeLessonId={course?.resumeLessonId}
                    />
                  )
                }) : <div className={Styles.NotFound}>You do not have any course.</div>}
                
                {/* Loading spinner when loading more items */}
                {isLoadingMore && (
                  <div className="text-center py-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading more...</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

        </Tab>
        <Tab eventKey="AI" title="Recommended" >
          <div className={Styles.CourseMainWrapper}>
            {status === "pending" ? <div className={Styles.NotFound}>Loading...</div> : recommendedCourses && recommendedCourses?.length > 0 ? recommendedCourses?.filter(course => !course?.isArchive)?.map((course) => {
              return (
                <CreatedModules
                  key={course?._id}
                  title={course?.title}
                  description={course?.description}
                  thumbnailEquation={course?.thumbnailEquation}
                  thumbnail={course?.thumbnail}
                  instructorImage={course?.instructor?.image}
                  instructorName={course.instructor?.name}
                  duration={course?.totalDurationInMins}
                  type={course?.type}
                  id={course._id}
                  progressPercentage={course?.percent || course?.progressPercentage || 0}
                  status={course?.status}
                  resumeLessonId={course?.resumeLessonId}
                />
              )
            }) : <div className={Styles.NotFound}>No recommended courses found.</div>}
          </div>
        </Tab>
      </Tabs>
    </>
  );
};

export default MyCourse;
