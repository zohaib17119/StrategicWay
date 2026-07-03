/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, memo } from "react";
import { SurveyCreatorComponent, SurveyCreator } from "survey-creator-react";
import "survey-core/defaultV2.css";
import "survey-creator-core/survey-creator-core.css";
import { setLicenseKey } from "survey-core";
import Styles from "./styles.module.scss"
import { Serializer } from "survey-core";
// Question-level weight
Serializer.addProperty("question", {
  name: "questionWeight:number",
  category: "Scoring",
  default: 0
});

setLicenseKey(import.meta.env.VITE_APP_SURVEY_JS_SECRET);

function SurveyCreatorWidget({ json, setCompletedSurvey }: { json: any, setCompletedSurvey: (param: Object) => void }) {
  let [creator, setCreator] = useState<any>();

  if (creator === undefined) {
    let options = {
      showLogicTab: false,
      showTranslationTab: false,
      showJSONEditorTab: false,
      showDesignerTab: true,
    };
    creator = new SurveyCreator(options);
    creator.saveSurveyFunc = (no: any, callback: any) => {
      setCompletedSurvey(creator.JSON);
      callback(no, true);
    };
    setCreator(creator);
  }

  creator.JSON = json;

  return (
    <div className={Styles.surveyContainer} >
      <SurveyCreatorComponent creator={creator} />
    </div>
  );
}

export default memo(SurveyCreatorWidget);
