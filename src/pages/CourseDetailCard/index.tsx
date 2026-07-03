import { useState } from "react";
import Styles from "./Styles.module.scss";
import Button from "../../components/common/Button";
import { Row, Col } from "react-bootstrap";
import VideoBox from "../../components/common/VideoBox";
import { useNavigate } from "react-router-dom";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import { useCourse } from "src/hooks/form/useCourse";
import CommonModal from "src/components/Modals/CommonModal";
import AlgebraThumbnail from "src/components/LearningCourseAiThumbnail";
import { useAuth } from "src/hooks/useAuth";
import { formatTimeFromMinutes } from "src/utils/FormatTimeFromMinutes";
import GlobalStyles from "src/global.module.scss";
import { domainConfig } from "src/hooks/useDomainConfig";
const CourseThumbnail = domainConfig.ai_detail.course_placeholder;

const CourseDetailCard = ({ progressPercentage, title, description,thumbnailEquation, thumbnail, instructorName, instructorImage, duration, type, id, status, resumeLessonId = null }) => {
  const navigate = useNavigate();
  const { ThemeSettings, permission } = useAuth()
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { deleteCourse } = useCourse(null);
  

  const courseDelete = (e) => {
    e.stopPropagation()
    deleteCourse(id).then(() => {
      setShowDeleteModal(!showDeleteModal);
    });
  };

  // Determine navigation path based on course status and type
  const getNavigationPath = () => {
    const basePath = type === "AI" ? `/interactive-learning-ai?id=${id}` : `/learning-course/${id}`;
    
    // If course is in progress and has a resume lesson ID, navigate to that lesson
    if (status === "inProgress" && resumeLessonId && type !== "AI") {
      return `/learning-course/${id}?lesson=${resumeLessonId}`;
    }
    
    return basePath;
  };

  // Determine button label based on course status
  const getButtonLabel = () => {
    if (status === "inProgress") return "Resume Course";
    if (status === "completed") return "Start Again";
    return "Start Course"; // Default for "notStarted" or undefined
  };

  return (
    <>
      <div className={Styles.CardDetailMainWrapper} onClick={() => permission["learningAdmin"] ? navigate(`${type === "AI" ? `/interactive-learning-ai?id=${id}` : `/learning-course/${id}`}`) : null} >
        <Row className={`${Styles.addGapSmallScreen} align-items-start`} style={{ marginLeft: 0, marginRight: 0 }}>
          <Col xs={12} md={12} lg={3} className="mb-3 mb-lg-0">
            {type === "AI" ?
              <div className={`${GlobalStyles.heroCourse}`} style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
                <AlgebraThumbnail
                  heading={title?.split(" ")[0]}
                  subheading1={(() => {
                    const parts = title?.split(" ") || [];
                    const selected = parts?.slice(1, 3)?.join(" ");
                    return parts?.length > 3 ? selected + " ..." : selected;
                  })()}
                  equation={thumbnailEquation ? thumbnailEquation : "∫ x²dx = x³/3 + C"}
                  thumbnail={ThemeSettings?.ai_detail?.course_placeholder ? ThemeSettings?.ai_detail?.course_placeholder : CourseThumbnail}
                  style={{
                    "--thumb-w": "100%",
                    "--thumb-h": "240px",
                    width: '100%',
                    maxWidth: '100%'
                  }}
                />
              </div>
              :
              <div className={Styles.ThumbnailMainWrapper}>
                <VideoBox poster={thumbnail} source={""} />
                <div className={Styles.CourseDuration}>{formatTimeFromMinutes(duration)} </div>
              </div>
            }
          </Col>
          <Col xs={12} md={12} lg={3} className="mb-3 mb-lg-0">
            <div>
              <div className={Styles.CourseHeading}>COURSE</div>
              <div className={Styles.CourseTitle}>{title}</div>
              <div className={Styles.CourseDetailMain}>
                <div className={Styles.InstructorDetailMainWrapper}>
                  <div className={Styles.InstructorImageMain}>
                    <img fetchPriority="high" decoding="async" src={type === "AI" ? ThemeSettings?.ai_detail?.banner_image ? ThemeSettings?.ai_detail?.banner_image : CourseThumbnail : instructorImage} alt="" />
                  </div>
                  <div>
                    <div className={Styles.InstructorName}>{type === "AI" ? ThemeSettings?.ai_detail?.name ? ThemeSettings?.ai_detail?.name : "ROBI" : instructorName}</div>
                    <div className={Styles.InstructorType}>INSTRUCTOR</div>
                  </div>
                </div>
                <div>
                  {type === "AI" ? null : <div className={Styles.LessonDuration}>{formatTimeFromMinutes(duration)}/Lesson</div>}
                  <div className={Styles.LessonCount}>10 Lessons</div>
                </div>
              </div>
            </div>
          </Col>
          <Col xs={12} md={12} lg={4} className="mb-3 mb-lg-0">
            <div className={Styles.Seperator}>
              <div className={Styles.CourseDescription}>
                {showFullDescription ? description : `${description?.slice(0, 250)}...`}
                {description?.length > 250 ?
                  <span className={Styles.ReadMoreButton} onClick={(e) => { setShowFullDescription(!showFullDescription) }}>
                    {showFullDescription ? "Read Less" : "Read More"}
                  </span>
                  : null}
              </div>
              <div className={Styles.ActionButtonMainWrapper}>
                {permission["learningAdmin"] ?
                  <>
                    <Button
                      label={"Edit Module"}
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(type === "AI" ? `/edit-ai-interactive-course-form/${id}` : `/edit-video-course-form/${id}`)
                      }
                      }
                      size="large"
                      variant={"primary"}
                      customClasses="AdjustPaddingOfButtonForResponsive"
                    />
                    <Button
                      label={"Delete Module"}
                      variant="redOutlined"
                      size="large"
                      onClick={(e) => {
                        e.stopPropagation()
                        setShowDeleteModal(true)
                      }}
                      customClasses="AdjustPaddingOfButtonForResponsive"
                    />
                  </>
                  :
                  <div className="w-100">
                    <Button
                      label={getButtonLabel()}
                      onClick={() => navigate(getNavigationPath())}
                      size="large"
                      variant={"primary"}
                      customClasses="AdjustPaddingOfButtonForResponsive"
                    />
                  </div>
                }
              </div>
            </div>
          </Col>
          {progressPercentage !== null && progressPercentage !== undefined && Number(progressPercentage) > 0 && (
            <Col xs={12} md={12} lg={2} className="mb-3 mb-lg-0">
              <div className={Styles.ProgressCol}>
                <div className={Styles.ProgressPercentage}>
                  {progressPercentage}%
                </div>
                <div className={`${Styles.taskProgressbar}`}>
                  <div className={Styles.ProgressBar}>
                    <div className={Styles.ProgressBarDone} style={{ width: `${progressPercentage}%` }}></div>
                  </div>
                </div>
              </div>
            </Col>
          )}
        </Row>
        <CommonModal
          setShow={setShowDeleteModal}
          show={showDeleteModal}
          Component={
            <DeleteModalComponent setShow={setShowDeleteModal} title={title} onSubmit={(e) => courseDelete(e)} confirmationTitle="Course" />
          }
        />
      </div >
    </>
  );
};

export default CourseDetailCard;
