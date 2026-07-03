import { Col, Row } from 'react-bootstrap';
import SurveyCard from 'src/components/SurveyCard';
import Styles from "./styles.module.scss"

const SurveyContent = ({surveytransmissions, status, notFoundText }) => {
    return (
        <>
                <Row className='mt-2 p-0 m-0'>
                    {surveytransmissions?.length ? surveytransmissions?.map((survey: any, index: number) => {
                        return (
                            <Col lg={6} key={survey._id}>
                                <div className={Styles.SurveyWrapper}>
                                    <p className={Styles.SurveyCount}>{index + 1}</p>
                                    <SurveyCard
                                        survey_title={survey.surveyTransmissionName}
                                        survey_description={survey.surveyTransmissionDescription}
                                        survey_perc={survey.completedPercentage}
                                        survey_status="Complete"
                                        survey_Id={survey.surveyTransmissionId}
                                        survery_Archive={survey?.surveyTransmissionIsArchived}
                                    />
                                </div>

                            </Col>
                        );
                    }) : <div className='mt-2 graphik-medium ' >{notFoundText}</div>}
                </Row>
        </>
    )
}

export default SurveyContent