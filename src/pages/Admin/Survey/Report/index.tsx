import { useState, useEffect } from 'react';
import 'survey-analytics/survey.analytics.min.css';
import { Model } from 'survey-core';
import { VisualizationPanel, VisualizerBase } from 'survey-analytics';
import { useNavigate, useParams } from 'react-router-dom';
import { useSurveyResponse } from 'src/hooks/form/useSurveyResponse';
import { modifiedArr } from 'src/business/Survey';
import { Col, Row } from 'react-bootstrap';
import { roles } from 'src/constants/roles';
import Can from "src/components/Can"
import Heading from 'src/components/common/Heading';
import { useDispatch } from "react-redux";
import { setToggleButtonOn } from "src/store/apps/ToggleRecommendationButton";
import { HiOutlineChevronLeft } from 'react-icons/hi';



const vizPanelOptions = {
  allowHideQuestions: false,
  haveCommercialLicense: true
}

VisualizerBase.customColors = [
  "#2394ae",
  "#bf161f",
  "#f5a41d",
];

export default function App() {

  const { getSurveyResponseReportById, store: { surveyreports } } = useSurveyResponse();

  
  const dispatch = useDispatch();
  const [survey, setSurvey] = useState(null);
  const [surveyResults, setSurveyResults] = useState(null);

  const [vizPanel, setVizPanel] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    dispatch(setToggleButtonOn()); 
    
    if (!id) return;
    getSurveyResponseReportById(id)
  }, [id]);

  useEffect(() => {
    if (!surveyreports?.length) return;

    const modified = modifiedArr(surveyreports)

    try {
      const survey = new Model(modified.survey);
      setSurvey(survey);
      setSurveyResults(modified?.reports);

    } catch (error) {
      console.log(error, "err")
    }

  }, [surveyreports]);


  useEffect(() => {
    if (!survey) return;
    try {
      const vizPanel = new VisualizationPanel(
        survey.getAllQuestions(),
        surveyResults,
        vizPanelOptions
      );
      // @ts-ignore
      vizPanel.showHeader = false;
      setVizPanel(vizPanel);

    } catch (err) {
      console.log(err, "err")
    }
  }, [survey, surveyResults])


const navigate = useNavigate();

  useEffect(() => {
    if (!vizPanel) return;
    document.getElementById("surveyVizPanel").innerHTML = ""
    vizPanel.render(document.getElementById("surveyVizPanel"));
  }, [vizPanel, survey]);

  return (
    <>
      <Row className="d-flex align-items-center mb-2">
        <Col md={12} className='d-flex align-items-center'>
          <Can allowedRoles={[roles.ADMIN]}>
            <span className="f24 arrow-icon cursor-pointer" onClick={ () => navigate(-1)}>
              <HiOutlineChevronLeft />
            </span>
            <Heading label='Survey Results' variant='heading1' />
          </Can>
        </Col>
        {/* <Col md={6}>
          <WorkspaceParticipants />
        </Col> */}
      </Row>
      <Row>
        <Col md={6}>
          <Heading label={surveyreports[0]?.surveyTransmissionId?.name} variant='heading3' className='mx-3' />
        </Col>
      </Row>
      <div id="surveyVizPanel" />
    </>
  );
}
