/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, lazy } from "react";
import Styles from "./styles.module.scss";
import { useBusinessQuestions } from "src/hooks/form/useBusinessQuestion";
import UploadLoader from "../UploadLoader";
import { useLocation } from "react-router";
import { useAuth } from "src/hooks/useAuth";
const SurveyCreatorWidget = lazy(() => import('src/components/BusinessInfoMain/BusinessQuestions'))


function BusinessInfoMain() {
  const location = useLocation();
  const { pathname } = location;
  const splitLocation = pathname.split("/");
  const [businessId, setBusinessId] = useState('');
  const { user } = useAuth()
  const [jsonData, setJsonData] = useState(null);
  const { getBusinessQuestions, store: { businessQuestions, status } } = useBusinessQuestions(null);

  useEffect(() => {
    setBusinessId(user?.business?._id || user?._id)
  }, [user])

  const businessQuesJSON = () => {
    if (!businessId) return;
    getBusinessQuestions(businessId);
  }

  useEffect(() => {
    businessQuesJSON();
  }, [businessId])

  useEffect(() => {
    // @ts-ignore: Ignoring TSLint Warnings
    if (businessQuestions !== '') {
      // @ts-ignore: Ignoring TSLint Warnings
      const dynJSON = JSON.parse(businessQuestions?.question)
      setJsonData(dynJSON);
    } else return;
  }, [businessQuestions])

  return (
    <>
      {
        jsonData !== null ?
          <div
            className={` surveyQuestionsMain ${splitLocation[splitLocation.length - 1] === "business-info"
              ? `${Styles.businessInfo_AuthLayout}`
              : ""
              }`}
          >
            <SurveyCreatorWidget json={jsonData} />
          </div>
          :
          <div>
            <UploadLoader text="Loading Business Questions" />
          </div>
      }
    </>
  );
}

export default BusinessInfoMain;
