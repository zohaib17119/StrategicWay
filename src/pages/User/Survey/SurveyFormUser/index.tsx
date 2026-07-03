import React, { useEffect, useState, lazy } from "react";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/PageSkeletonLoader";
import { useNavigate, useParams } from "react-router-dom";
import { useSurveyResponse } from "src/hooks/form/useSurveyResponse";
import { HiOutlineChevronLeft } from "react-icons/hi";
import { updateSurveyJsonData } from "src/utils/Survey";
const UserSurveyQuestions = lazy(() => import('src/pages/User/Survey/UserSurveyQuestions'))

function SurveyFormUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getSurveyResponseById, store: { surveyresponse, status } } = useSurveyResponse();
    const [jsonData, setJsonData] = useState(null);

    useEffect(() => {
        getSurveyResponseById(id)
    }, [id])

    useEffect(() => {
        if (!surveyresponse?.surveyTemplateId?.survey) return;
        
        const parsedJson = JSON.parse(surveyresponse.surveyTemplateId.survey);
        const updatedJson = updateSurveyJsonData(
            parsedJson,
            surveyresponse?.surveyTransmissionId?.name,
            surveyresponse?.surveyTransmissionId?.description
        );
        
        setJsonData(updatedJson);
    }, [surveyresponse])

    useEffect(() => {
        return () => {
            setJsonData(null)
        }
    }, [])

    return (
        <>
            <SkeletonLoading loaded={(status === "pending" || !jsonData) ? false : true} loader={<PageSkeletonLoader />} >
                <div className="f24 d-flex align-items-center cursor-pointer arrow-icon" onClick={() => navigate(-1)}>
                    <HiOutlineChevronLeft />Back
                </div>
                <UserSurveyQuestions json={jsonData} />
            </SkeletonLoading>
        </>
    );
}

export default SurveyFormUser;
