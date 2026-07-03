import { lazy, useState } from "react";
import { Accordion } from "react-bootstrap";
import Styles from "../styles.module.scss";
import Button from 'src/components/common/Button'
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { RxDragHandleDots2 } from "react-icons/rx";
import { BiPlus } from "react-icons/bi";
import { ISurveyCategoryWithTemplates } from "src/types/survey";
import { useSurveyCategory } from "src/hooks/form/useSurveyCategory";
import { isSuccessResponse } from "src/constants/apiResponses";
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import { useForm } from "react-hook-form";
const EditNewTemplateCategory = lazy(() => import("src/components/EditNewTemplateCategory"));
const CreateNewTemplateCategory = lazy(() => import("src/components/CreateNewTemplateCategory"));
import { handleSurveyCategories } from "src/store/apps/surveycategory";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useSurveyTemplate } from "src/hooks/form/useSurveyTemplate";
import { handleSurveyDraggableArray } from "src/business/Survey";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";

const SurveyTab = ({ surveycategories }: { surveycategories: any }) => {
  const { control, handleSubmit, setValue } = useForm({
    mode: "onChange",
  });
  const { permission, user } = useAuth();
  const checkPermissionForCreateNewSurveyCategory = checkpermissionFunction(permission, "SurveysAdmin", user?.role_code)
  const checkPermissionForEditDeleteCategory = checkpermissionFunction(permission, "SurveysAdmin", user?.role_code)

  const dispatch = useDispatch<AppDispatch>();
  const { addSurveyCategory, deleteSurveyCategory, updateSurveyCategory } = useSurveyCategory();
  const { updateSurveyTemplateCategory } = useSurveyTemplate();
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCreateCategory = async (data: { name: string }) => {
    const { payload } = await addSurveyCategory(data);
    if (isSuccessResponse(payload)) {
      setShowModal(false);
    }
  };

  const handleDeleteCategory = async () => {
    const { payload } = await deleteSurveyCategory(selectedCategory);
    if (isSuccessResponse(payload)) {
      setShowDeleteModal(false);
    }
  };

  const handleEditCategory = async (data: { name: string }) => {
    const { payload } = await updateSurveyCategory(selectedCategory, data);
    if (isSuccessResponse(payload)) {
      setShowEditModal(false);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    try {
      const { updatedCategories, destinationCategoryIndex } = handleSurveyDraggableArray(result, surveycategories);
      dispatch(handleSurveyCategories(updatedCategories));
      updateSurveyTemplateCategory(result.draggableId, {
        surveyCategoryId: updatedCategories[destinationCategoryIndex]._id,
      });
    } catch (error) {
      console.log(error, "error");
    }
  };

  return (
    <>
      <Accordion
        alwaysOpen
        defaultActiveKey="0"
        className={Styles.surveyAccordion}
      >
        <DragDropContext onDragEnd={onDragEnd}>
          {surveycategories?.map(
            (elem: ISurveyCategoryWithTemplates, index: number) => {
              return (
                <Accordion.Item
                  key={elem._id}
                  eventKey={index.toString()}
                  className={Styles.surveyItem}
                >
                  <Accordion.Header>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h2>{elem?.name}</h2>
                      </div>
                      {
                        checkPermissionForEditDeleteCategory === 'show' ? (
                          <div className={Styles.actionBtns}>
                            <Button
                              label="Edit"
                              color="primary"
                              textBold={true}
                              withOutOutline={true}
                              onClick={() => {
                                setSelectedCategory(elem._id);
                                setValue("name", elem?.name);
                                setShowEditModal(true);
                              }}
                            />
                            <Button
                              label="Delete"
                              color="secondary"
                              withOutOutline={true}
                              textBold={true}
                              onClick={() => {
                                setSelectedCategory(elem._id);
                                setShowDeleteModal(true);
                              }}
                            />
                          </div>
                        ) : checkPermissionForEditDeleteCategory === 'lock' ? (
                          <div className={`${Styles.actionBtns} dflexCenter`}>
                            <div>
                              <Button
                                label="Edit"
                                color="primary"
                                textBold={true}
                                withOutOutline={true}
                                disable
                              />
                              <IconButton
                                icon={<FaLock className="mb-3 user-offline-opacity2 f14 c-gray" />}
                                content="Upgrade to get access"
                                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                tooltipPlacement="top"
                              />
                            </div>
                            <div>
                              <Button
                                label="Delete"
                                color="secondary"
                                withOutOutline={true}
                                textBold={true}
                                disable
                              />
                              <IconButton
                                icon={<FaLock className="mb-3 ms-0 user-offline-opacity2 f14 c-gray" />}
                                content="Upgrade to get access"
                                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                tooltipPlacement="top"
                              />
                            </div>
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
                          {elem?.surveyTemplates?.map((item, index) => (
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
                                  <span className={Styles.surveyDragIcon}>
                                    <RxDragHandleDots2 />
                                  </span>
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
              );
            }
          )}
        </DragDropContext>
      </Accordion>

      {
        checkPermissionForCreateNewSurveyCategory === 'show' ? (
          <>
            <div className={Styles.categoryBtn}>
              <Button
                onClick={() => setShowModal(!showModal)}
                label="Add a Category"
                color="primary"
                icon={<BiPlus />}
              />
            </div>
            <CreateNewTemplateCategory
              show={showModal}
              setShow={setShowModal}
              onSubmit={handleCreateCategory}
            />
          </>
        ) : checkPermissionForCreateNewSurveyCategory === 'lock' ? (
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
      <EditNewTemplateCategory
        show={showEditModal}
        setShow={setShowEditModal}
        onSubmit={handleEditCategory}
        control={control}
        handleSubmit={handleSubmit}
      />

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
  );
};

export default SurveyTab;
