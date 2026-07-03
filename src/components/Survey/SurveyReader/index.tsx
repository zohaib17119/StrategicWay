import { useEffect, useMemo } from 'react';
import { Model, type SurveyModel } from 'survey-core';
import { Survey } from 'survey-react-ui';
import "survey-core/defaultV2.min.css";
import { json } from 'src/constants/survey';

type Props = {
    selectedSurvey?: any;
    data?: Record<string, any>;
    onSurveyReady?: (survey: SurveyModel) => void;
    onComplete?: (data: Record<string, any>, survey: SurveyModel) => void;
    onValueChanged?: (data: Record<string, any>, survey: SurveyModel) => void;
};

const SurveyReader = ({
    selectedSurvey,
    data,
    onSurveyReady,
    onComplete,
    onValueChanged,
}: Props) => {
    const survey = useMemo(() => {
        const model = new Model(!selectedSurvey ? json : selectedSurvey);
        model.showCompletedPage = false;
        model.completedHtml = "";
        return model;
    }, [selectedSurvey]);

    useEffect(() => {
        onSurveyReady?.(survey);
    }, [onSurveyReady, survey]);

    useEffect(() => {
        survey.data = data ?? {};
    }, [data, survey]);

    useEffect(() => {
        if (!onComplete) return;
        const handler = (sender: SurveyModel) => {
            onComplete(sender.data as any, sender);
        };
        survey.onComplete.add(handler);
        return () => {
            survey.onComplete.remove(handler);
        };
    }, [onComplete, survey]);

    useEffect(() => {
        if (!onValueChanged) return;
        const handler = (sender: SurveyModel) => {
            onValueChanged(sender.data as any, sender);
        };
        survey.onValueChanged.add(handler);
        return () => {
            survey.onValueChanged.remove(handler);
        };
    }, [onValueChanged, survey]);

    return <Survey model={survey} />;
}

export default SurveyReader
