/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import "survey-core/defaultV2.min.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { json } from 'src/constants/survey';
import { useCertificates } from 'src/hooks/form/useCertificate';

import QuizModalComponent from './QuizModalComponent';


export default function UserQuizQuestions() {
    const [searchParams] = useSearchParams();
    const cert_id = searchParams.get('cert_id');
    const quiz_id = searchParams.get('quiz_id');

    const [showCompletedModal, setShowCompletedModal] = useState(false);
    const navigate = useNavigate();
    const [quizJSON, setQuizJSON] = useState(null);
    const [quizScore, setQuizScore] = useState(0);

    const { getCertificateQuiz, addQuizAns, store: { certificate_quiz } } = useCertificates(null);

    const survey = new Model(quizJSON);

    const onComplete = (survey: any) => {
        const correct_ans = survey.getCorrectedAnswerCount();
        const total_questions = survey.getQuizQuestionCount();
        const percentage = (correct_ans / total_questions) * 100;
        setQuizScore(percentage);
        const body = {
            assignedCertificate: cert_id,
            answer: JSON.stringify(survey.data),
            progress: percentage,
            status: percentage >= 50 ? 'PASS' : 'FAILED'
        }
        if (!cert_id) return;
        addQuizAns(body).then(() => setShowCompletedModal(true) )
    }

    useEffect(() => {
        if (!quiz_id) return;
        getCertificateQuiz(quiz_id)
    }, [quiz_id]);

    useEffect(() => {
        // @ts-ignore
        if (!certificate_quiz?.survey) return;
        // @ts-ignore
        setQuizJSON(certificate_quiz?.survey)
    }, [certificate_quiz])


    const modalOnSubmit = () => {
        navigate(`/certifications`)
    }

    return (
        <div>
            <Survey
                model={survey}
                onComplete={() => onComplete(survey)}
            >
            </Survey>
          <QuizModalComponent setShow={setShowCompletedModal} score={quizScore} onSubmit={modalOnSubmit} />
        </div>
    );
}