import { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { roles } from 'src/constants/roles';
import Can from "src/components/Can";
import Heading from 'src/components/common/Heading';
import Styles from './styles.module.scss'
import Button from 'src/components/common/Button'
import SurveyReader from 'src/components/Survey/SurveyReader';
import SurveyCreatorWidget from "src/components/Survey/SurveyCreator/SurveyCreator";
import { json } from 'src/constants/survey';
import { useSurveyTemplate } from 'src/hooks/form/useSurveyTemplate';
import { HiOutlineChevronLeft } from 'react-icons/hi';

const ReviewServey = ({ onReviewSubmit, handleSubmit, surveytemplate, setParentMode, transmissionStatus, surveyName, surveyDescription }) => {
    const {
        updateSurveyTemplate,
    } = useSurveyTemplate();

    const [survey, setSurvey] = useState(null)
    const [mode, setMode] = useState<"create" | "edit">("create")

    useEffect(() => {
        if (!surveytemplate?.survey) return
        const parsedSurvey = JSON.parse(surveytemplate.survey);
        setSurvey({ 
            ...surveytemplate, 
            survey: {
                ...parsedSurvey,
                title: surveyName || parsedSurvey.title,
                description: surveyDescription || parsedSurvey.description
            }
        })
    }, [surveytemplate, surveyName, surveyDescription])

    const onComplete = (updatedSurvey: Object) => {
        updateSurveyTemplate(surveytemplate._id, {
            survey: JSON.stringify({
                ...updatedSurvey,
                title: surveyName,
                description: surveyDescription
            }),
            title: surveytemplate.title,
            description: surveytemplate.description,
            surveyCategoryId: surveytemplate.surveyCategoryId._id
        }).then(() => {
            setMode("create")
        })
    }
    const onBackToSetting = () => {
        if (mode === "create") {
            setParentMode("create")
        }
        setMode("create")
    };

    return (
        <>
            <form onSubmit={handleSubmit(onReviewSubmit)}>

                <Row className="d-flex align-items-center mb-4">
                    <Col className="d-flex align-items-center">
                        <Can allowedRoles={[roles.ADMIN]}>
                            <span className='f24 arrow-icon cursor-pointer' onClick={onBackToSetting} >
                                <HiOutlineChevronLeft />
                            </span>
                            <Heading label='Review Survey' variant='heading1' />
                        </Can>
                    </Col>
                </Row >
                <Row>
                    {mode === 'create' ?
                        <Col md={12}>
                            <div className={`${Styles.singleTemplateList}`}>
                                <SurveyReader selectedSurvey={survey?.survey} />
                            </div>
                        </Col>
                        :
                        <Col md={12}>
                            <div className={`${Styles.singleTemplateList}`}>
                                <SurveyCreatorWidget
                                    json={survey?.survey ? survey?.survey : json}
                                    setCompletedSurvey={onComplete}
                                />
                            </div>
                        </Col>
                    }
                </Row>
                <Row className={mode === 'edit' ? 'mt-3' : null}>
                    <Col md={4} className={Styles.surveyBtn}>
                        <Button type='submit' label='Create Survey' variant='secondary' isLoading={transmissionStatus === "pending" ? true : false} />
                    </Col>
                    <Col md={4} className={Styles.surveyBtn}>
                        {mode === "create" ?
                            <Button type='button' onClick={() => setMode("edit")} label='Edit Survey' variant='outlined' />
                            :
                            <Button type='button' onClick={() => setMode("create")} label='Cancel' variant='outlined' />
                        }
                    </Col>
                </Row>
            </form>
        </>
    )
}

export default ReviewServey;