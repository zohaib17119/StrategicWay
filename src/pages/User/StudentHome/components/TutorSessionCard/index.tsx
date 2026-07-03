import React from 'react';
import Styles from './styles.module.scss';

interface TutorSessionCardProps {
  title: string;
  date: string;
  duration: string;
  status: 'AI-Tutor' | 'Advisor' | 'Completed';
  onClick?: () => void;
}

const TutorSessionCard: React.FC<TutorSessionCardProps> = ({
  title,
  date,
  duration,
  status,
  onClick,
}) => {
  const getStatusClass = () => {
    switch (status) {
      case 'AI-Tutor':
        return Styles.statusAtTime;
      case 'Advisor':
        return Styles.statusAdvisor;
      case 'Completed':
        return Styles.statusCompleted;
      default:
        return '';
    }
  };

  return (
    <div className={Styles.tutorSessionCard} onClick={onClick}>
      <div className={Styles.sessionHeader}>
        <span className={`${Styles.statusBadge} ${getStatusClass()}`}>
          {status}
        </span>
        <svg className={Styles.arrowIcon} width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7.5 5L12.5 10L7.5 15" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <h4 className={Styles.sessionTitle}>{title}</h4>
      <div className={Styles.sessionInfo}>
        <span className={Styles.sessionDate}>{date}</span>
      </div>
      <div className={Styles.sessionDuration}>
        <span>Duration: {duration}</span>
      </div>
    </div>
  );
};

export default TutorSessionCard;
