import { Col, Row } from 'react-bootstrap'
import UserSurveyCard from 'src/components/UserSurveyCard'
import Styles from "./styles.module.scss"

const SurveyContent = ({ surveyresponses, handleSelect, status, notFoundText }) => {
    return (
        <>
            <Row className='mt-2 p-0 m-0'>
                {surveyresponses?.length ? surveyresponses?.map((survey: any, index: number) => {
                    return (
                        <Col md={6} className={`cursor-pointer ${survey.status === "COMPLETED" ? 'pointer-events-none' : ''}`} onClick={() => handleSelect(survey)}>
                            <div className={Styles.SurveyWrapper}>
                                <p className={Styles.SurveyCount}>{index + 1}</p>
                                <UserSurveyCard
                                    surveyTitle={survey?.surveyTransmissionId?.name}
                                    surveyDescription={survey?.surveyTransmissionId?.description}
                                    surveyStatus={survey?.status}
                                />
                            </div>
                        </Col>
                    )
                }) : <div className='mt-2 graphik-medium' >{notFoundText}</div>}
            </Row>
        </>
    )
}

export default SurveyContent