import React from 'react';
import { ProgressBar } from 'react-bootstrap';
import Styles from './styles.module.scss';
import AlgebraThumbnail from 'src/components/LearningCourseAiThumbnail';
import { useAuth } from 'src/hooks/useAuth';
import GlobalStyles from "src/global.module.scss";
import VideoBox from 'src/components/common/VideoBox';
import { formatTimeFromMinutes } from 'src/utils/FormatTimeFromMinutes';
import { useNavigate } from 'react-router';
import { domainConfig } from 'src/hooks/useDomainConfig';
const CourseThumbnail = domainConfig.ai_detail.course_placeholder;



interface CourseProgressCardProps {
    title: string;
    instructor: string;
    instructorAvatar?: string;
    thumbnail: string;
    thumbnailEquation?: string;
    currentLesson: number;
    totalLessons: number;
    duration: string;
    completionPercentage: number;
    type?: string;
    id?: string;
    status?: string;
    resumeLessonId?: string | null;
    progressPercentage?: number;
    onClick?: () => void;
}

const CourseProgressCard: React.FC<CourseProgressCardProps> = ({
    title,
    instructor,
    instructorAvatar,
    thumbnail,
    currentLesson,
    totalLessons,
    duration,
    completionPercentage,
    type,
    onClick,
    id,
    status,
    resumeLessonId = null,
    progressPercentage = 0,
    thumbnailEquation,

}) => {
    const { ThemeSettings, permission } = useAuth()
    const navigate = useNavigate();

    const getNavigationPath = () => {
        const basePath = type === "AI" ? `/interactive-learning-ai?id=${id}` : `/learning-course/${id}`;

        // If course is in progress and has a resume lesson ID, navigate to that lesson
        if (status === "inProgress" && resumeLessonId && type !== "AI") {
            return `/learning-course/${id}?lesson=${resumeLessonId}`;
        }

        return basePath;
    };
    return (
        <div className={Styles.courseProgressCard} onClick={() => permission["learningAdmin"] ? navigate(`${type === "AI" ? `/interactive-learning-ai?id=${id}` : `/learning-course/${id}`}`) : null}>
            <div className={Styles.thumbnailWrapper}>
                {type === "AI" ?
                    <div className={`mx-2 ${GlobalStyles.heroCourse}`}>
                        <AlgebraThumbnail
                            heading={title?.split(" ")[0]}
                            subheading1={(() => {
                                const parts = title?.split(" ") || [];
                                const selected = parts?.slice(1, 3)?.join(" ");
                                return parts?.length > 3 ? selected + " ..." : selected;
                            })()}
                            equation={thumbnailEquation}
                            thumbnail={ThemeSettings?.ai_detail?.course_placeholder ? ThemeSettings?.ai_detail?.course_placeholder : CourseThumbnail}
                            style={{
                                "--thumb-w": "100%",
                                "--thumb-h": "240px",
                            }}
                        />
                    </div>
                    :
                    <div className={Styles.ThumbnailMainWrapper}>
                        <VideoBox poster={thumbnail} source={""} />
                        <div className={Styles.CourseDuration}>{formatTimeFromMinutes(duration)} </div>
                    </div>
                }
                <div className={Styles.completionBadge}>{completionPercentage}% Complete</div>
            </div>
            <div className={Styles.courseDetails}>
                <div className={Styles.courseInfo}>
                    <span className={Styles.courseLabel}>COURSE</span>
                    <h3 className={Styles.courseTitle}>{title}</h3>
                </div>
                <div className={Styles.instructorInfo}>
                    <div className={Styles.instructorAvatar}>
                        {thumbnail ? (
                            <img fetchPriority="high" decoding="async" src={type === "AI" ? ThemeSettings?.ai_detail?.banner_image ? ThemeSettings?.ai_detail?.banner_image : CourseThumbnail : thumbnail}alt="" />
                        ) : (
                            <div className={Styles.avatarPlaceholder}>
                                {instructor.charAt(0).toUpperCase()}
                            </div>
                        )}
                    </div>
                    <div>
                        <span className={Styles.instructorName}>{ThemeSettings?.ai_detail?.name ? ThemeSettings?.ai_detail?.name : "ROBI"}</span>
                        <span className={Styles.instructorRole}>Instructor</span>
                    </div>

                </div>
                <div className={Styles.progressBarWrapper}>
                    <div className={Styles.progressBar}>
                        <div
                            className={Styles.progressFill}
                            style={{ width: `${completionPercentage}%` }}
                        ></div>
                    </div>
                </div>
                <div className={Styles.lessonProgress}>
                    <span className={Styles.lessonText}>
                        Lesson {currentLesson} of {totalLessons}
                    </span>
                    {type === "AI" ? null : <span className={Styles.duration}>{duration}</span>}
                </div>

                <button className={Styles.continueButton} onClick={() => navigate(getNavigationPath())}>
                    {completionPercentage === 100 ? 'Start Over' : (completionPercentage > 0 ? 'Continue Learning' : 'Start Course')}
                </button>
            </div>
        </div>
    );
};

export default CourseProgressCard;
