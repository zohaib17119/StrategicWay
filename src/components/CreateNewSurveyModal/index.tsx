import { lazy, useEffect, useState } from 'react';
import { Col, Modal, Row, Spinner } from 'react-bootstrap'
import Styles from './styles.module.scss';
import Heading from 'src/components/common/Heading'
import { AiOutlineFileText, AiOutlineClose } from 'react-icons/ai';
import Button from '../common/Button';
import { Link, useNavigate } from 'react-router-dom';
import { useSurveyTemplate } from 'src/hooks/form/useSurveyTemplate';
import SurveyReader from '../Survey/SurveyReader';
import ConfirmationModal from '../Modals/ConfirmationModal';
import { useSurveyCategory } from 'src/hooks/form/useSurveyCategory';
import { useAuth } from 'src/hooks/useAuth';
interface ICreateNewSurveyModal {
    show: boolean
    setShow: (param: boolean) => void
}
const CreateNewSurveyModal = ({ show, setShow }: ICreateNewSurveyModal) => {
    const navigate = useNavigate();
    const { deleteSurveyTemplate } = useSurveyTemplate()
    const { getSurveyCategoryWithTemplates, store: { surveycategoriestemplates } } = useSurveyCategory()
    const { permission } = useAuth();
    const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);

    const [selectedSurvey, setSelectedSurvey] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [filteredtemplate, setFilteredtemplate] = useState([])
    const [isNavigating, setIsNavigating] = useState(false);

    const handleCreateSurvey = () => {
        if (!selectedSurvey?._id) return;
        setIsNavigating(true);
        navigate(`/create-a-survey?template=${selectedSurvey._id}`);
    };

    const handleSelectSurvey = (survey: { title: string, description: string, survey: string, _id: string }) => {
        setSelectedSurvey({ ...survey, survey: JSON.parse(survey.survey) })
    }
    const handleDeleteSurveyTemplate = async () => {
        if (!selectedSurvey?._id) return;

        try {
            await deleteSurveyTemplate(selectedSurvey._id);
            setShowDeleteModal(false);
            setSelectedSurvey(null);
            await getSurveyCategoryWithTemplates();
            setShow(false);

        } catch (err) {
            console.error("Failed to delete template:", err);
        }
    };
    useEffect(() => {
        if (!show) return;
        (async () => {
            setIsLoadingTemplates(true);
            try {
                await getSurveyCategoryWithTemplates();
            } finally {
                setIsLoadingTemplates(false);
            }
        })();
    }, [show]);

    const toggleDeleteModal = () => {
        setShowDeleteModal(!showDeleteModal)
    }
    useEffect(() => {
        if (!surveycategoriestemplates?.length) return
        setFilteredtemplate(prevGoals => {
            let data = [];
            surveycategoriestemplates?.forEach((el: any) => {
                if (el?.surveyTemplates?.length) {
                    data?.push(el)
                }
            })
            return data;
        });
    }, [surveycategoriestemplates])

    return (
        <Modal
            show={show}
            onHide={() => setShow(false)}
            dialogClassName={Styles.modalDialog}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            contentClassName={Styles.modalContent}
            fullscreen="lg-down"
        >
            <Modal.Header className={`${Styles.modalHeader} border-0`}>
                <button
                    type="button"
                    className={Styles.closeButton}
                    onClick={() => setShow(false)}
                    aria-label="Close"
                >
                    <AiOutlineClose />
                </button>
            </Modal.Header>
            <Modal.Body className={`p-3 p-md-2 pt-0 ${Styles.modalBody}`}>
                <Row className='g-0'>
                    {isLoadingTemplates ? (
                        <Col xs={12} className="d-flex justify-content-center align-items-center py-5">
                            <Spinner animation="border" role="status" variant="secondary" />
                        </Col>
                    ) :
                        filteredtemplate?.length ?
                            <>
                                <Col xs={12} lg={3} className={`${Styles.leftTemplateList} mb-4 mb-lg-0`}>
                                    <Heading label='Template' variant='heading1' className='f40 mb-3 mb-md-2' />
                                    <div className={Styles.templateList}>
                                        {filteredtemplate?.map((el: any) => {
                                            return (
                                                <div key={el._id}>
                                                    <Heading label={el?.name} variant='heading1' className='f24 graphik-semibold mb-2' />
                                                    <ul className="list-unstyled">
                                                        {el?.surveyTemplates?.map((survey: any) => {
                                                            return (
                                                                <li
                                                                    key={survey._id}
                                                                    className={`${Styles.templateItem} ${selectedSurvey?._id === survey?._id ? Styles.active : ''}`}
                                                                    onClick={() => handleSelectSurvey({ title: survey?.title, description: survey?.description, survey: survey?.survey, _id: survey?._id })}
                                                                >
                                                                    <AiOutlineFileText />
                                                                    <span className="ms-2">{survey.title}</span>
                                                                </li>
                                                            )
                                                        })}
                                                    </ul>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </Col>

                                <Col xs={12} lg={9} className="ps-lg-4">
                                    <Heading label='Preview' variant='heading1' className='f40 md-mb-3' />
                                    <div className={Styles.singleTemplateList}>
                                        {!selectedSurvey ?
                                            <h3 className='text-center lg-mt-5 f24'>Please select a template to continue</h3>
                                            :
                                            <SurveyReader selectedSurvey={selectedSurvey ? selectedSurvey.survey : null} />
                                        }
                                    </div>
                                </Col>

                                <Col xs={12} className={`${Styles.surveyButtons}`}>
                                    <div className="d-flex flex-column flex-md-row justify-content-end gap-2">
                                        <Button
                                            disable={!selectedSurvey}
                                            label="Delete Template"
                                            onClick={() => setShowDeleteModal(true)}
                                            variant="outlined"
                                            color='gray'
                                            className="w-100 w-md-auto flex-shrink-0"
                                        />
                                        {permission["SurveysAdmin"] && (
                                            <Button
                                                disable={!selectedSurvey}
                                                label="Edit Template"
                                                variant="outlined"
                                                color='gray'
                                                onClick={() => navigate(`/create-template/${selectedSurvey?._id}`)}
                                                className="w-100 w-md-auto flex-shrink-0"
                                            />
                                        )}

                                        <Button
                                            disable={!selectedSurvey || isNavigating}
                                            isLoading={isNavigating}
                                            label="Create Survey"
                                            variant="secondary"
                                            onClick={handleCreateSurvey}
                                            className="w-md-auto"
                                        />
                                    </div>
                                </Col>
                            </>
                            :
                            <Col xs={12}>
                                <div className={Styles.noDataMessage}>
                                    No Survey Template Found
                                    <Link to="/create-template" className="ms-2">
                                        <span className={Styles.redirectLink}>Try Creating Here</span>
                                    </Link>
                                </div>
                            </Col>
                    }
                </Row>

            </Modal.Body>

            <ConfirmationModal
                show={showDeleteModal}
                onHide={toggleDeleteModal}
                okLabel={"OK"}
                cancelLabel={"Cancel"}
                title={"Confirmation!"}
                confirmation={"Are you sure you want to delete this template?"}
                cancel={toggleDeleteModal}
                proceed={() => handleDeleteSurveyTemplate()}
            />

        </Modal>
    )
}

export default CreateNewSurveyModal;