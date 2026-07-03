import { useEffect, useState } from 'react';
import { Col, Row, Dropdown } from 'react-bootstrap'
import Styles from './styles.module.scss'
import { useNavigate } from 'react-router-dom'
import Search from 'src/components/common/Search'
import CreateNewTemplateCategory from 'src/components/CreateNewTemplateCategory'
import { useSurveyCategory } from 'src/hooks/form/useSurveyCategory'
import { StatusCode } from 'src/constants/apiResponses'
import { toast } from 'react-toastify'
import { HiOutlineDotsHorizontal } from 'react-icons/hi'
import ConfirmationModal from 'src/components/Modals/ConfirmationModal'
import { FaPlus } from "react-icons/fa";
import { useAuth } from 'src/hooks/useAuth'
import Button from "src/components/common/Button";
import Heading from 'src/components/common/Heading'

const SurveyTemplateTab = () => {
    const navigate = useNavigate();
    const { addSurveyCategory, deleteSurveyCategory, updateSurveyCategory, store: { surveycategoriestemplates }, getSurveyCategoryWithTemplates } = useSurveyCategory()
    const { permission } = useAuth();
    const [showCreateNewTemplateCategory, setShowCreateNewTemplateCategory] = useState(false)
    const [categoryData, setCategoryData] = useState('')
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [categoryToDeleteId, setCategoryToDeleteId] = useState("");

    const handleCreateNewTemplateCategory = () => {
        setCategoryData(null)
        setShowCreateNewTemplateCategory(!showCreateNewTemplateCategory);
    };

    const handleCreateCategory = async (data: { name: string }) => {
        let response: any = null
        if ((categoryData as any)?._id) {
            if (data?.name.length > 0) {
                response = await updateSurveyCategory((categoryData as any)?._id, { name: data?.name })
            } else {
                toast.error('Please enter a name')
            }
        } else {
            response = await addSurveyCategory(data)
        }
        setCategoryData(null)
        if (response.payload.statusCode === StatusCode.SUCCESS) {
            handleCreateNewTemplateCategory()
            setCategoryData('')
        }
    }

    const renameCategory = (data: any) => {
        setCategoryData(data)
        setShowCreateNewTemplateCategory(true)
    }

    const toggleDeleteModal = () => {
        setShowDeleteModal(!showDeleteModal)
    }

    const handleDeleteSurveyCategory = async () => {
        if (categoryToDeleteId) {
            await deleteSurveyCategory(categoryToDeleteId);
            toggleDeleteModal();
        }
    };

    useEffect(() => {
        getSurveyCategoryWithTemplates()
    }, [])

    return (
        <>
            <Row>
                <Col className='text-left'>
                    <div className='my-3'>
                        <Search placeholder="Search" size="x-small" icon={true} variant="search1" />
                    </div>
                    <Heading label="Survey Templates" variant="heading2" className="f16 mt-4" />
                    <div className='mt-3'>
                        <Button
                            label="Create New Template"
                            variant="outlined"
                            color="primary"
                            onClick={() => navigate("/create-template")}
                            icon={<FaPlus />}
                        />
                    </div>
                    <div className={`${Styles.surveyTabList} mt-4 `}>
                        {surveycategoriestemplates?.map((elem) => {

                            return (
                                <>
                                    <div className={Styles.alignTheTestWithIcon}>
                                        <Heading label={elem.name} variant="heading3" className="f20 roboto-med" />
                                        <div className={Styles.iconThreeDotsSurvey}>
                                            <Dropdown className={`${Styles.dots} .createNewTempThreeDotIcon`}>
                                                <Dropdown.Toggle className={Styles.dotIcon}>
                                                    <HiOutlineDotsHorizontal />
                                                </Dropdown.Toggle>
                                                <Dropdown.Menu className={Styles.dropdownMenu}>
                                                    <Dropdown.Item
                                                        disabled={status === "pending" ? true : false}
                                                        onClick={() => renameCategory(elem)}

                                                    >
                                                        Rename Category
                                                    </Dropdown.Item>
                                                    <Dropdown.Item
                                                        disabled={status === "pending" ? true : false}
                                                        onClick={() => {
                                                            setCategoryToDeleteId(elem._id);
                                                            setShowDeleteModal(true)
                                                        }}
                                                        className={Styles.dlt}
                                                    >
                                                        Delete Category
                                                    </Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </div>
                                    <ul>
                                        {elem?.surveyTemplates?.length ? elem.surveyTemplates.map((surveys) => {
                                            return (
                                                <li>{surveys.title}</li>
                                            )
                                        }) : <li>No Survey Templates</li>}

                                    </ul>
                                    <ConfirmationModal
                                        show={showDeleteModal}
                                        onHide={toggleDeleteModal}
                                        okLabel={"Yes"}
                                        cancelLabel={"No"}
                                        title={"Confirmation!"}
                                        confirmation={`Are you sure you want to delete "${elem.name}" Category?`}
                                        cancel={toggleDeleteModal}
                                        proceed={() => handleDeleteSurveyCategory()}
                                    />
                                </>
                            )
                        })}
                    </div>
                    {permission["SurveysAdmin"] ?
                        <div>
                            <Button
                                label="New Category"
                                variant="filled"
                                onClick={handleCreateNewTemplateCategory}
                                icon={<FaPlus />}
                            />
                        </div> : null}
                </Col>
            </Row>
            <CreateNewTemplateCategory data={categoryData} show={showCreateNewTemplateCategory} setShow={handleCreateNewTemplateCategory} onSubmit={handleCreateCategory} />
        </>
    )
}

export default SurveyTemplateTab;