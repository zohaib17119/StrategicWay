import { lazy, useState } from 'react'
import { Accordion, OverlayTrigger, Tooltip } from 'react-bootstrap'
import Styles from "../styles.module.scss";
import Button from 'src/components/common/Button'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { RxDragHandleDots2 } from 'react-icons/rx';
import { BiPlus } from 'react-icons/bi';
import { isSuccessResponse } from 'src/constants/apiResponses';
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import { useForm } from 'react-hook-form';
const EditNewTemplateCategory = lazy(() => import("src/components/EditNewTemplateCategory"));
const CreateNewTemplateCategory = lazy(() => import("src/components/CreateNewTemplateCategory"));
import { ILearningCategoryWithCourses } from 'src/types/learning';
import { useLearningCategory } from 'src/hooks/form/useLearningCategory';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'src/store';
import { handleLearningCategories } from 'src/store/apps/learningcategory';
import { useCourse } from 'src/hooks/form/useCourse';
import { handleLearningDraggableArray } from 'src/business/Learning';
import { useAuth } from 'src/hooks/useAuth';
import IconButton from 'src/components/common/IconButton';
import { FaLock } from 'react-icons/fa6';
import { checkpermissionFunction } from 'src/utils/checkpermissionFunction';

const LearningTab = ({ learningcategories }: { learningcategories: any }) => {

    const {
        control,
        handleSubmit,
        setValue
    } = useForm({
        mode: "onChange",
    });

    const dispatch = useDispatch<AppDispatch>()
    const { permission, user } = useAuth();
    const { addLearningCategory, deleteLearningCategory, updateLearningCategory } = useLearningCategory()
    const { updateCourse } = useCourse(null)

    const [showModal, setShowModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)

    const [selectedCategory, setSelectedCategory] = useState(null)

    const handleCreateCategory = async (data: { name: string }) => {
        const { payload } = await addLearningCategory(data)
        if (isSuccessResponse(payload)) {
            setShowModal(false)
        }
    }

    const handleDeleteCategory = async () => {
        const { payload } = await deleteLearningCategory(selectedCategory)
        if (isSuccessResponse(payload)) {
            setShowDeleteModal(false)
        }
    }

    const handleEditCategory = async (data: { name: string }) => {
        const { payload } = await updateLearningCategory(selectedCategory, data)
        if (isSuccessResponse(payload)) {
            setShowEditModal(false)
        }
    }

    const onDragEnd = (result) => {
        if (!result.destination) return;
        try {
            const { updatedCategories, destinationCategoryIndex } = handleLearningDraggableArray(result, learningcategories)
            dispatch(handleLearningCategories(updatedCategories));
            updateCourse(result.draggableId, { learningCategoryId: updatedCategories[destinationCategoryIndex]._id })
        } catch (error) {
            console.log(error, 'error')
        }
    };
    const checkPermissionForEditDeleteModuleCategory = checkpermissionFunction(permission, "learningAdmin", user?.role_code)
    const checkPermissionForCreateNewModulesCategory = checkpermissionFunction(permission, "learningAdmin", user?.role_code)


    return (
        <>
            <Accordion defaultActiveKey="0" className={Styles.surveyAccordion} alwaysOpen>
                <DragDropContext onDragEnd={onDragEnd}>
                    {learningcategories?.map((elem: ILearningCategoryWithCourses, index: number) => {
                        return (
                            <Accordion.Item key={elem._id} eventKey={index.toString()} className={Styles.surveyItem}>
                                <Accordion.Header>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div><h2>{elem?.name}</h2></div>
                                        {
                                            checkPermissionForEditDeleteModuleCategory === 'show' ? (
                                                <div className={Styles.actionBtns}>
                                                    <Button label="Edit" color="black"
                                                        onClick={() => {
                                                            setSelectedCategory(elem._id)
                                                            setValue("name", elem?.name)
                                                            setShowEditModal(true)
                                                        }} />
                                                    <Button label="Delete" color="black" onClick={() => {
                                                        setSelectedCategory(elem._id)
                                                        setShowDeleteModal(true)
                                                    }} />
                                                </div>
                                            ) : checkPermissionForEditDeleteModuleCategory === 'lock' ? (
                                                <div className={`${Styles.actionBtns} dflexCenter`}>
                                                    <OverlayTrigger
                                                        placement="top"
                                                        overlay={<Tooltip className={`lockTooltipGlobalBtn`}> Upgrade to get Access</Tooltip>}
                                                    >
                                                        <span>
                                                            <Button
                                                                iconLocation="after"
                                                                icon={<FaLock className="f18 c-gray" />}
                                                                label="Edit"
                                                                color="gray"
                                                                disable
                                                                variant="filled" className="f14"
                                                            />
                                                        </span>
                                                    </OverlayTrigger>
                                                    <OverlayTrigger
                                                        placement="top"
                                                        overlay={<Tooltip className={`lockTooltipGlobalBtn`}> Upgrade to get Access</Tooltip>}
                                                    >
                                                        <span>
                                                            <Button
                                                                iconLocation="after"
                                                                icon={<FaLock className="f18 c-gray" />}
                                                                label="Delete"
                                                                color="gray"
                                                                disable
                                                                variant="filled" className="f14"
                                                            />
                                                        </span>
                                                    </OverlayTrigger>
                                                </div>
                                            ) : null
                                        }
                                    </div>
                                </Accordion.Header>
                                <Accordion.Body className={Styles.surveybody}>
                                    <Droppable droppableId={elem._id}>
                                        {(provided) => (
                                            <ul
                                                ref={provided.innerRef}
                                                {...provided.droppableProps}
                                            >
                                                {elem?.courses?.map((item, index) => (
                                                    <Draggable
                                                        key={item._id}
                                                        draggableId={item._id}
                                                        index={index}
                                                    >
                                                        {(provided) => (
                                                            <li
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                            >
                                                                <span className={Styles.surveyDragIcon}><RxDragHandleDots2 /></span>
                                                                <span>{item.title}</span>
                                                            </li>
                                                        )}
                                                    </Draggable>
                                                ))}
                                                {provided.placeholder}
                                            </ul>
                                        )}
                                    </Droppable>

                                </Accordion.Body>
                            </Accordion.Item>
                        )
                    })}
                </DragDropContext>
            </Accordion>
            {
                checkPermissionForCreateNewModulesCategory === 'show' ? (
                    <>
                        <div className={Styles.categoryBtn}>
                            <Button onClick={() => setShowModal(!showModal)} label="Add a Category" color="black" icon={<BiPlus />} />
                        </div>
                        <CreateNewTemplateCategory show={showModal} setShow={setShowModal} onSubmit={handleCreateCategory} />
                    </>
                ) : checkPermissionForCreateNewModulesCategory === 'lock' ? (
                    <>
                        <div className={`${Styles.categoryBtn} dflexCenter`}>
                            <Button
                                label="Add a Category"
                                color="primary"
                                icon={<BiPlus className="c-gray" />}
                                disable
                            />
                            <IconButton
                                icon={<FaLock className="mb-3 user-offline-opacity2 f14 c-gray" />}
                                content="Upgrade to get access"
                                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                tooltipPlacement="top"
                            />
                        </div>
                    </>
                ) : null
            }
            {/* Create Modal */}

            {/* Edit Modal */}
            <EditNewTemplateCategory show={showEditModal} setShow={setShowEditModal} onSubmit={handleEditCategory} control={control}
                handleSubmit={handleSubmit} />

            {/* Delete Modal */}
            <ConfirmationModal
                show={showDeleteModal}
                onHide={() => setShowDeleteModal(!showDeleteModal)}
                okLabel={"OK"}
                cancelLabel={"Cancel"}
                title={"Confirmation!"}
                confirmation={"Are you sure you want to delete this category?"}
                cancel={() => setShowDeleteModal(!showDeleteModal)}
                proceed={handleDeleteCategory}
            />
        </>
    )
}

export default LearningTab