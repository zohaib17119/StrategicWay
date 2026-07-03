import React from 'react';
import Styles from './styles.module.scss';
import { useSurveyResponse } from 'src/hooks/form/useSurveyResponse';
import { useNavigate } from 'react-router';

interface SurveyCardProps {
  survey: any
}

const SurveyCard: React.FC<SurveyCardProps> = ({ survey }) => {
  const navigate = useNavigate()

  const { getSurveyResponse, store: { surveyresponses, total, status }, updateSurveyResponse } = useSurveyResponse()

  const handleStart = () => {
    updateSurveyResponse(survey._id, { status: "IN_PROGRESS", questions: [] }).then(() => {
      navigate(`/survey-form/${survey._id}`)
    })
  }
  return (
    <div className={Styles.surveyCard}>
      <div className={Styles.surveyContent}>
        <h4 className={Styles.surveyTitle}>{survey?.surveyTransmissionId?.name}</h4>
        <p className={Styles.surveyDescription}>{survey?.surveyTransmissionId?.description}</p>
      </div>
      <button className={Styles.takeSurveyButton} onClick={handleStart}>
        Take Survey
      </button>
    </div>
  );
};

export default SurveyCard;
