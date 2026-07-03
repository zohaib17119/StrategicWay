import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useCourse } from "src/hooks/form/useCourse";
import Styles from "./styles.module.scss"
import Loading from "src/components/Loading";
import MinimalVideoPlayer from "src/components/VideoPlayer";
import CourseDetailSection from "src/components/CourseDetailSection";

const LearningCourseDetailUser = () => {
  const { id } = useParams()
  const [searchParams] = useSearchParams();
  const lessonId = searchParams.get('lesson'); // Get lesson ID from URL query params

  const { store: { course, status }, AddLessonExpression, CreateNotes, addView, addProgressView } = useCourse(id);
  const [LessonIndex, setLessonIndex] = useState(0);
  const [viewcountReached, setViewcountReached] = useState(false);
  const [progressReached, setProgressReached] = useState(false);

  // Set lesson index when course loads or when lesson ID is specified in URL
  useEffect(() => {
    if (course?.lessons && lessonId) {
      // Find the index of the lesson with the specified ID
      const lessonIndex = course.lessons.findIndex(lesson => lesson._id === lessonId);
      if (lessonIndex !== -1) {
        setLessonIndex(lessonIndex);
      }
    }
  }, [course?.lessons, lessonId]);

  const nextHandler = () => {
    if (LessonIndex < course?.lessons?.length - 1) {
      setLessonIndex(LessonIndex + 1)
      setViewcountReached(false)
      setProgressReached(false)
    }
  }
  const previousHandler = () => {
    if (LessonIndex > 0) {
      setLessonIndex(LessonIndex - 1)
      setViewcountReached(false)
      setProgressReached(false)
    }
  }

  useEffect(() => {
    if (viewcountReached) {
      addView({ courseId: id, lessonId: course?.lessons[LessonIndex]?._id })
    }
  }, [viewcountReached])

  useEffect(() => {
    if (progressReached) {
      addProgressView({ courseId: id, lessonId: course?.lessons[LessonIndex]?._id })
    }
  }, [progressReached])

  return (
    <Loading
      loaderContainerClass=""
      loaderWrapperClass=""
      loaded={status === "pending" ? false : true}
    >
      <div>
        <div>
          <div className={Styles.CourseDetailMainHeading}>Course</div>
          <div className={Styles.CourseDetailMainHeading}>{course?.title}</div>
        </div>
        <div className={Styles.VideoPlayerWrapper}>
          <MinimalVideoPlayer url={course?.lessons?.length && course?.lessons[LessonIndex]?.videoUrl} posterUrl={course?.thumbnail}
            viewcountReached={viewcountReached}
            setViewcountReached={setViewcountReached}
            progressReached={progressReached}
            setProgressReached={setProgressReached} />
        </div>
        <div>
          <CourseDetailSection course={course} lessonIndex={LessonIndex} AddLessonExpression={AddLessonExpression} CreateNotes={CreateNotes} nextHandler={nextHandler} previousHandler={previousHandler} />
        </div>
      </div>

    </Loading>

  );
};

export default LearningCourseDetailUser;
