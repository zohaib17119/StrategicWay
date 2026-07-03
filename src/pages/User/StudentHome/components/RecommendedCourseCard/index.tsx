import React from 'react';
import Styles from './styles.module.scss';
import { useNavigate } from 'react-router';
import AlgebraThumbnail from 'src/components/LearningCourseAiThumbnail';
import VideoBox from "src/components/common/VideoBox";
import GlobalStyles from "src/global.module.scss";
import { formatTimeFromMinutes } from 'src/utils/FormatTimeFromMinutes';
import { useAuth } from 'src/hooks/useAuth';
import { domainConfig } from 'src/hooks/useDomainConfig';
const CourseThumbnail = domainConfig.ai_detail.course_placeholder;

interface RecommendedCourseCardProps {
  title: string;
  instructor: string;
  thumbnail?: string;
  instructorAvatar?: string;
  duration: string;
  lessons: number;
  category: string;
  type?: string;
  id?: string;
}

const RecommendedCourseCard: React.FC<RecommendedCourseCardProps> = ({
  title,
  instructor,
  thumbnail,
  instructorAvatar,
  duration,
  lessons,
  category,
  type,
  id,
}) => {
  const navigate = useNavigate();
  const { ThemeSettings } = useAuth();
  const getNavigationPath = () => {
    const basePath = type === "AI" ? `/interactive-learning-ai?id=${id}` : `/learning-course/${id}`;
    return basePath;
  };
  return (
    <div className={Styles.recommendedCourseCard}>
      <div className={Styles.cardHeader}>
        <span className={Styles.categoryBadge}>{category}</span>
      </div>
      <div className={Styles.courseContent}>
        <h3 className={Styles.courseTitle}>{title}</h3>
        <div className={Styles.instructorInfo}>
          <div className={Styles.instructorAvatar}>
            {thumbnail ? (
              <img fetchPriority="high" decoding="async" src={type === "AI" ? ThemeSettings?.ai_detail?.banner_image ? ThemeSettings?.ai_detail?.banner_image : CourseThumbnail : thumbnail} alt="" />
            ) : (
              <div className={Styles.avatarPlaceholder}>
                {instructor.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className={Styles.instructorDetails}>
            <span className={Styles.instructorName}>{ThemeSettings?.ai_detail?.name ? ThemeSettings?.ai_detail?.name : "ROBI"}</span>
            <span className={Styles.instructorRole}>Instructor</span>
          </div>
        </div>
        {type === "AI" ? (
          <div className={Styles.courseStats}>
          </div>
        ) : (
        <div className={Styles.courseStats}>
          <div className={Styles.stat}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z" stroke="#666666" strokeWidth="1.5" />
              <path d="M8 4V8L10.5 10.5" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>{duration}</span>
          </div>
          <div className={Styles.stat}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4.5H14V12.5C14 13.0523 13.5523 13.5 13 13.5H3C2.44772 13.5 2 13.0523 2 12.5V4.5Z" stroke="#666666" strokeWidth="1.5" />
              <path d="M2 4.5L8 8.5L14 4.5" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>{lessons} {lessons === 1 ? "lesson" : "lessons"}</span>
          </div>
        </div>
        )} 
        <button className={Styles.viewButton}  onClick={() => navigate(getNavigationPath())}>View Details</button>
      </div>
    </div>
  );
};

export default RecommendedCourseCard;
