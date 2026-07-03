import React from "react";
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import "survey-core/defaultV2.min.css";
import { useNavigate, useParams } from "react-router-dom";
import { useSurveyResponse } from "src/hooks/form/useSurveyResponse";
import { Serializer } from "survey-core";

/** Register custom scoring properties (REQUIRED in runtime) */
Serializer.addProperty("question", {
    name: "questionWeight:number",
    default: 0
});

Serializer.addProperty("itemvalue", {
    name: "answerWeight:number",
    default: 0
});

export default function UserSurveyQuestions(props: { json: any; }) {
    const navigate = useNavigate()
    const { id } = useParams();
    const survey = new Model(props.json);
    const { updateSurveyResponse } = useSurveyResponse()

    const onComplete = (survey: any) => {

        const formattedArray = [];

        for (const key in survey.data) {
            formattedArray.push({
                name: key,
                answer: survey.data[key],
            });
        }

        updateSurveyResponse(id, {
            status: "COMPLETED",
            questions: formattedArray
        }).then((payload) => {
            navigate("/complete-survey")
        })
    }

    return (
        <div>
            <Survey
                model={survey}
                data={{}}
                onComplete={() => onComplete(survey)}
            >
            </Survey>
        </div>
    );
}