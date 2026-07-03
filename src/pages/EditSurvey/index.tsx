import { useState, useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import SelectUsers from "src/components/Survey/SelectUsers";
import SurveyCreatorWidget from "src/components/Survey/SurveyCreator/SurveyCreator";
import { json } from "src/constants/survey";
import { useSurvey } from "src/hooks/form/useSurvey";
import { useParams } from "react-router-dom";
import Button from 'src/components/common/Button'

function Surveys() {
  const { id } = useParams();
  const {
    updateSurvey,
    getSurveyById,
    store: { survey },
  } = useSurvey(null);

  const [selectedUsers, setSelectedUsers] = useState([]);
  const [completedSurvey, setCompletedSurvey] = useState(null);
  const [surveyJson, setSurveyJson] = useState(null);
  const [showSurveyForm, setShowSurveyForm] = useState(false);
  const [surveyValues, setSurveyValues] = useState({
    name: "",
    description: "",
    assigned: "",
  });

  useEffect(() => {
    if (completedSurvey) {
      updateSurvey(id, {
        survey: completedSurvey,
        assigned: selectedUsers.map(el => {
          return el.key
        }),
        name: surveyValues.name,
        description: surveyValues.description,
      });
    }
  }, [completedSurvey, selectedUsers]);

  useEffect(() => {
    getSurveyById(id);
  }, [id]);

  useEffect(() => {
    // @ts-ignore  Ignoring TSLint Warnings
    if (survey?.survey) {
      // @ts-ignore  Ignoring TSLint Warnings
      setSurveyJson(JSON.parse(survey?.survey));
      setSurveyValues({
        ...surveyValues,
        // @ts-ignore  Ignoring TSLint Warnings
        name: survey.name,
        // @ts-ignore  Ignoring TSLint Warnings
        description: survey.description,
        // @ts-ignore  Ignoring TSLint Warnings
        assigned: survey.assigned,
      });
    }

    // @ts-ignore Ignoring TSLint Warnings
  }, [survey?.survey]);

  return (
    <Row>
      {showSurveyForm ? (
        <Col md={12}>
          <SurveyCreatorWidget
            /* @ts-ignore Ignoring TSLint Warnings */
            json={survey?.survey ? surveyJson : json}
            setCompletedSurvey={setCompletedSurvey}
          />
        </Col>
      ) : (
        <Col md={12}>
          {/* @ts-ignore Ignoring TSLint Warnings */}
          <SelectUsers
            selectedUsers={selectedUsers}
            setSelectedUsers={setSelectedUsers}
            surveyValues={surveyValues}
            setSurveyValues={setSurveyValues}
          />
          <div className="d-flex justify-content-end mt-4">
            <Button label="Next" onClick={() => setShowSurveyForm(true)} />
          </div>
        </Col>
      )}
    </Row>
  );
}

export default Surveys;
