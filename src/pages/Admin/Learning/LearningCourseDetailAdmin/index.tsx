import { useState } from "react";
import Button from 'src/components/common/Button'
import { useParams, useNavigate } from "react-router-dom";
import { useCourse } from "src/hooks/form/useCourse";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import ArchiveModalComponent from "src/components/ArchiveModalComponent";
import CommonModal from "src/components/Modals/CommonModal";
import Styles from "./styles.module.scss"
import Loading from "src/components/Loading";
import MinimalVideoPlayer from "src/components/VideoPlayer";
import CourseDetailSection from "src/components/CourseDetailSection";

const LearningCourseDetailAdmin = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { deleteCourse, updateCourse, store: { course, status }, AddLessonExpression, CreateNotes, addView, addProgressView } = useCourse(id);
  const [LessonIndex, setLessonIndex] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);

  const nextHandler = () => {
    if (LessonIndex < course?.lessons?.length - 1) {
      setLessonIndex(LessonIndex + 1)
    }
  }
  const previousHandler = () => {
    if (LessonIndex > 0) {
      setLessonIndex(LessonIndex - 1)
    }
  }

  const courseDelete = () => {
    deleteCourse(id).then(() => {
      setShowDeleteModal(!showDeleteModal)
      navigate("/learning")
    })
  }

  const publishStatus = course?.isArchive;

  const courseArchive = () => {
    updateCourse(id, { isArchive: !publishStatus }).then(() => {
      setShowArchiveModal(!showArchiveModal)
    })
  }


  return (
    <Loading
      loaderContainerClass=""
      loaderWrapperClass=""
      loaded={status === "pending" ? false : true}
    >
      <div>
        <div>
          <h5>Course</h5>
          <div className={Styles.CourseDetailMainHeading}>{course?.title}</div>
        </div>

        <div className={`${Styles.ActionButtonsMainWrapper} d-flex flex-column flex-lg-row gap-2`}>
          <Button
            label="Edit module"
            size="large"
            onClick={() => navigate(`/edit-video-course-form/${course?._id}`)}
            className="w-100 w-lg-auto"
          />
          <Button
            label="Delete module"
            size="large"
            color="redOutlined"
            onClick={() => setShowDeleteModal(true)} 
            className="w-100 w-lg-auto"
          />
          <Button
            label={publishStatus ? "Unarchive module" : "Archive module"}
            size="large"
            color="outlined"
            onClick={() => setShowArchiveModal(true)} 
            className="w-100 w-lg-auto"
          />
        </div>

        <div className={`${Styles.VideoPlayerWrapper}`}>
          <MinimalVideoPlayer
            url={course?.lessons?.length && course?.lessons[LessonIndex]?.videoUrl} posterUrl={course?.thumbnail} />
        </div>
        <div>
          <CourseDetailSection course={course} lessonIndex={LessonIndex} AddLessonExpression={AddLessonExpression} CreateNotes={CreateNotes} nextHandler={nextHandler} previousHandler={previousHandler} />
        </div>
      </div>

      <CommonModal
        show={showDeleteModal}
        setShow={(e) => setShowDeleteModal(e)}
        Component={
          <DeleteModalComponent setShow={setShowDeleteModal} title={course?.title} onSubmit={courseDelete} />
        }
      />
      <CommonModal
        show={showArchiveModal}
        setShow={(e) => setShowArchiveModal(e)}
        Component={
          <ArchiveModalComponent setShow={setShowArchiveModal} title={course?.title} onSubmit={courseArchive} />
        }
      />
    </Loading>

  );
};

export default LearningCourseDetailAdmin;
