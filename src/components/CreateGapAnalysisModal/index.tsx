import { useState } from 'react';
import { Col, Modal, Row } from 'react-bootstrap'
import Styles from './styles.module.scss';
import Heading from 'src/components/common/Heading'
import { AiOutlineFileText } from 'react-icons/ai';
import Button from '../common/Button';
import { Link } from 'react-router-dom';
const gapAnalysisOldChartTemplate = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Templates/Gap Analysis Old Chart.png"
const opportunityStatusReportTemplate = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Templates/Opportunity Status Report.png"
interface ICreateNewSurveyModal {
    show: boolean
    setShow: (param: boolean) => void
}
const CreateGapAnalysisModal = ({ show, setShow }: ICreateNewSurveyModal) => {
    const [selectedTemplate, setSelectedTemplate] = useState(null)

    const handleSelectTemplate = (template) => {
        setSelectedTemplate(template)
    }
    const obj = [
        {
            name: "Featured Templates",
            templates: [
                {
                    _id: 1,
                    title: "Gap Analysis",
                    description: "description",
                    template: gapAnalysisOldChartTemplate
                },
                {
                    _id: 2,
                    title: "Opportunity Status Report",
                    description: "description",
                    template: opportunityStatusReportTemplate
                }
            ]
        }
    ]
    return (
        <Modal
            show={show}
            onHide={() => setShow(false)}
            dialogClassName={`${Styles.width_1400}`}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            contentClassName={`${Styles.modalContent}`}
        >
            <Modal.Body>
                <Row className='px-3'>
                    {obj?.length ?
                        <>
                            <Col md={3} className={`${Styles.lefTemplateList}  ${Styles.TemplateListScroll}`}>
                                <div className={Styles.templateList}>
                                    {obj?.map((el: any) => {
                                        return (
                                            <>
                                                <Heading label={el?.name} />
                                                <ul>
                                                    {el?.templates?.map((template: any , i) => {
                                                        return (
                                                            <li key={i} className={selectedTemplate?._id === template?._id ? Styles.active : null}
                                                                onClick={() => handleSelectTemplate(template)}
                                                            ><AiOutlineFileText /> <span>{template.title}</span></li>
                                                        )
                                                    })}
                                                </ul>
                                            </>
                                        )
                                    })}
                                </div>
                            </Col>
                            <Col md={9}>
                                <div className={`${Styles.singleTemplateList} ${Styles.TemplateListScroll}`}>
                                    {!selectedTemplate ? <h3 className='text-center '>Choose a Template.</h3> :
                                        <div className={Styles.templateViewer}>
                                            <img fetchPriority="high" decoding="async"src={selectedTemplate?.template} />
                                        </div>
                                    }
                                </div>
                            </Col>
                            <Col md={12} className={`text-right mt-4 ${Styles.surveyButtons}`}>
                                <Button disable={!selectedTemplate} label="Create"
                                />
                            </Col>
                        </>
                        : <div className={Styles?.NoDataMessage}>No Survey Template Found <Link to="/create-template"> <span className={Styles?.RedirectLink}>Try Creating Here</span></Link></div>
                    }
                </Row>

            </Modal.Body>
        </Modal>
    )
}

export default CreateGapAnalysisModal;