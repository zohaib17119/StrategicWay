/* eslint-disable @typescript-eslint/no-explicit-any */
import 'survey-core/defaultV2.min.css';
import { StylesManager, Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
StylesManager.applyTheme("defaultV2");
import { useBusinessQuestions } from 'src/hooks/form/useBusinessQuestion';
import { useBusinessAnswers } from 'src/hooks/form/useBusinessAnswers';
import { useEffect, useState } from 'react';
import { useAuth } from 'src/hooks/useAuth';
import { useLocation } from 'react-router-dom';
export default function SurveyCreatorWidget(props: { json: any; }) {


    const location = useLocation();
    const { pathname } = location;
    const splitLocation = pathname.split("/");


    const { store: { businessQuestions } } = useBusinessQuestions(null);
    const { postBusinessAnswers, updateBusinessAnswers, getBusinessAnswers, store: { businessAnswers } } = useBusinessAnswers(null);
    const { user } = useAuth();
    const [defaultAnswers, setDefaultAnswers] = useState({});
    const myCss = {
        question: {
            pagetitle: "pagetitle-custom-survey",
            header: "tilte-custom-survey",
            content: "inputBox-custom-survey",
        },
        checkbox: {
            content: "checkbox-custom-survey",
        },
        page: {
            root: "root-custom-survey",
        },
    };
    const survey = new Model(props.json);


    if (splitLocation[2] !== 'business-setting') {
        survey.addNavigationItem({
            id: "survey_skip_current_page",
            title: "Skip",
            visibleIndex: 49,
            action: () => {
                onComplete(survey);
            }
        });
    }


    const onComplete = (survey: any) => {
        if (!businessQuestions) return;
        // @ts-ignore: Ignoring TSLint Warnings
        if (user?.businessQuestionsAnswered) {
            updateBusinessAnswers(
                // @ts-ignore: Ignoring TSLint Warnings
                businessQuestions?.business,
                {
                    answers: survey.data,
                    // @ts-ignore: Ignoring TSLint Warnings
                    business: businessQuestions?.business
                }
            )
            return;
        }
        postBusinessAnswers({
            answers: survey.data,
            // @ts-ignore: Ignoring TSLint Warnings
            business: businessQuestions?.business
        })
    }
    useEffect(() => {
        // @ts-ignore: Ignoring TSLint Warnings
        getBusinessAnswers(user?.business?._id)
        // @ts-ignore: Ignoring TSLint Warnings
    }, [user?.business?._id])

    useEffect(() => {
        // @ts-ignore: Ignoring TSLint Warnings
        setDefaultAnswers(businessAnswers?.answers)
        // @ts-ignore: Ignoring TSLint Warnings
    }, [businessAnswers?.answers])

    survey.data = defaultAnswers;

    return (
        <div className='businessinfo-survey'>
            <Survey
                model={survey}
                css={myCss}
                onComplete={() => onComplete(survey)}
            >
            </Survey>

        </div>
    );
}