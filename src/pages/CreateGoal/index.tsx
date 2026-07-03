import { useState, useEffect, lazy, useMemo } from "react";
import Styles from "./styles.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { getRemainingBusinessGoalsFetchAction, getRemainingUserBusinessGoalsFetchAction, } from "src/store/apps/global";
import { getAllUsersIncludingMyProfile } from 'src/store/apps/auth'
import { FiCalendar } from "react-icons/fi";
import { Col, Row } from "react-bootstrap";
import { RiAddFill } from "react-icons/ri";
import { useGoals } from "src/hooks/form/useGoals";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { IUser } from "src/types/auth";
import { dateInputFormat, getTodayDate } from "src/utils/date";
import { useAuth } from "src/hooks/useAuth";
import SecondaryTaskCard from "src/components/SecondaryTaskCard";
import SelectCustom from "src/components/common/Form/SelectCustom";
import { RxCross2 } from "react-icons/rx";
import CreateCanvas from "src/components/TaskOffCanvas/CreateCanvas";
import { stepsData } from "src/constants/CreateGoalPageStaticData";
import { stripHtmlTags } from "src/utils/ExtractTextFromHtmlTags";
import EditCanvas from "src/components/TaskOffCanvas/EditCanvas";
import CreateNewGoalModal from "src/components/Modals/CreateNewGoalModal";
import { useLocation } from "react-router-dom";
import { createBusinessGoalAction } from "src/store/apps/global";
import { formatTaskNameByUnderscore } from "src/utils/text";
import { useRobiAi } from "src/hooks/useRobiAi";

import Heading from 'src/components/common/Heading';
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const TooltipCustom = lazy(() => import("src/components/common/TooltipCustom"));
import Button from 'src/components/common/Button'

const NewGoalimg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/campaign/OKR_image.png";
const ObjectivesImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Objectives Red.png";
const DepartmentImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Departments.png";
const DueDateImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Due Date.png";
const GoalImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Goal (Red).png";
const InitiativesImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Initiatives.png";
const KeyResultImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Key Results.png";
const StepsImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Steps.png";
const TasksImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Tasks.png";

interface Validation {
  value: any;
  message: string;
}

interface Validations {
  businessGoal: Validation;
  departments?: Validation;
  steps?: Validation;
  dueDate?: Validation;
}

const CreateGoal = () => {
  const dispatch = useDispatch<AppDispatch>();
  const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
  // @ts-ignore
  const { permission, user } = useAuth();

  const business_goals = useSelector((state: RootState) => state.global.remaining_business_goals);
  const departments = useSelector((state: RootState) => state.goal.department);
  const { getAllDepartments, addGoalWithTask, store: { status, createStatus } } = useGoals(null);
  const [GoalAddModal, setGoalAddModal] = useState(false)
  const [GoalDetails, setGoalDetails] = useState({
    businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
    dueDate: getTodayDate(),
    steps: [""],
    departments: [],
    tasks: [],
    isRobiTask: false
  })
  const [CreateGoalButtonDisable, setCreateGoalButtonDisable] = useState(false)
  const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState([]);
  const [selectedParticipants, setSelectedParticipants] = useState<IUser[] | []>([]);
  const [CanvasFormData, setCanvasFormData] = useState({
    title: "",
    taskdueDate: getTodayDate(),
    percentage: 0,
    comments: [],
    history: []
  })
  const [description, setDescription] = useState("")
  const [comments, setComments] = useState([]);
  const [ShowCreateCanvas, setShowCreateCanvas] = useState(false)
  const [ShowEditCanvas, setShowEditCanvas] = useState(false)
  const validations: Validations = {
    businessGoal: { value: GoalDetails?.businessGoal?._id, message: "Please select a goal." },
  };
  const [errors, setError] = useState<any>({
    businessGoal: { message: "" },
    departments: { message: "" },
    steps: { message: "" },
    dueDate: { message: "" },
  });

  const routerLocation = useLocation();
  let robiData = routerLocation.state;


  useEffect(() => {
    if (robiData?.date) {
      setCreateGoalButtonDisable(true)
      setGoalDetails(prev => {
        return {
          ...prev,
          dueDate: robiData?.date,
          steps: robiData?.steps,
          departments: robiData?.department,
          tasks: robiData?.task?.map((el) => {
            return {
              ...el,
              workspace: [],
              participants: [],
              assignee: [],
              percentage: 0,
              title: formatTaskNameByUnderscore(el?.title),
              taskdueDate: el?.dueDate,
              qaStatus: null,
              priority: null,
            }
          }),
          isRobiTask: true
        };
      })
      // @ts-ignore
      setDescription(robiData?.task?.description)
      HandleCreateNewBussinessGoal()
    }
  }, [])

  const HandleCreateNewBussinessGoal = async () => {
    try {
      const result = await dispatch(createBusinessGoalAction({
        type: "ORGANIZATION",
        function: "Other",
        // @ts-ignore
        module: robiData?.module ? robiData?.module : "Brand Strategy",
        facing: robiData?.facing ? robiData?.facing : 'EMPLOYEE',
        industry: user?.business?.industry,
        title: robiData?.goalName,
        description: robiData?.goalDescription
      })).unwrap()
      let newGoal = result?.data?.data
      setGoalDetails(prev => {
        return {
          ...prev,
          businessGoal: newGoal ? {
            value: newGoal?.title ?? "",
            title: newGoal?.title ?? "",
            label: newGoal?.title ?? "",
            _id: newGoal?._id ?? "",
            description: newGoal?.description ?? "",
          } : {
            _id: "",
            value: "",
            label: "",
            title: "",
            description: "",
          },
        };
      })
      setCreateGoalButtonDisable(false)
    } catch (error) {
      console.log(error, "error")
    }
  }

  const handleChange = (e) => {
    setGoalDetails({ ...GoalDetails, [e.target.name]: e.target.value });
  };

  const HandleAddNewStep = () => {
    setGoalDetails((prevDetails) => ({ ...prevDetails, steps: [...prevDetails.steps, ""] }));
  };

  const HandleStepChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    setError((prevState) => ({ ...prevState, steps: { ...prevState?.steps, message: "" } }))
    let updatedSteps = [...GoalDetails.steps];
    updatedSteps[index] = e.target.value;
    setGoalDetails((prevDetails) => ({ ...prevDetails, steps: updatedSteps }));
  };

  const HandleStepDelete = (index: number) => {
    setError((prevState) => ({ ...prevState, steps: { ...prevState?.steps, message: "" } }))
    let updatedSteps = [...GoalDetails.steps];
    updatedSteps.splice(index, 1);
    setGoalDetails((prevDetails) => ({ ...prevDetails, steps: updatedSteps }));
  };
  const handleSelectTask = (item: any, index: any) => {
    console.log("create goal item=============>", item);
    const obj = {
      index: index,
      title: item?.title,
      taskdueDate: item?.taskdueDate,
      percentage: item?.percentage,
      comments: item?.comments,
      qaStatus: item?.qaStatus || null,
      priority: item?.priority || null,
      developerSelfTestChecklist: item?.developerSelfTestChecklist,
      history: item?.history || []
    }
    setDescription(item?.description ?? [])
    setComments(item?.comments ?? [])
    setShowEditCanvas(true);
    setCanvasFormData(obj)
    setSelectedParticipants(item.participants ?? []);
    setSelectedWorkspace(item.workspace ?? []);
    setSelectedAssignee(item.assignee ?? []);
  };

  const CreateGoalSubmit = async () => {
    const newErrors = { ...errors };
    const isEmptyStep = GoalDetails?.steps?.length === 0 || GoalDetails?.steps?.some(step => step === "");
    let checkTaskDate = IsTaskDueDateGreater()
    if (isEmptyStep) {
      const errorMessage = GoalDetails?.steps.length > 1 ? "Please fill out all steps before submitting." : "Please add a step.";
      validations.steps = { value: false, message: errorMessage };
    }
    if (checkTaskDate && !(GoalDetails?.dueDate < getTodayDate())) {
      const errorMessage = "Tasks listed below should not have due dates later than the goal's due date."
      validations.dueDate = { value: false, message: errorMessage };
    }
    if (permission['tasksAdmin'] && !GoalDetails?.departments?.length && !GoalDetails?.isRobiTask) {
      const errorMessage = "Please select at least one department."
      validations.departments = { value: false, message: errorMessage };
    }

    Object?.keys(validations)?.forEach((field) => {
      if (!validations[field]?.value || !validations[field]?.value?.length) {
        newErrors[field] = { message: validations[field]?.message };
      } else {
        newErrors[field] = { message: "" };
      }
    });
    if (Object?.keys(newErrors)?.some(key => newErrors[key].message)) return setError(newErrors);
    const submitData = {
      title: GoalDetails?.businessGoal?.title,
      description: GoalDetails?.businessGoal?.description,
      businessGoalId: GoalDetails?.businessGoal?._id,
      departmentIds: GoalDetails?.departments?.map((el) => el?._id || el?.id) || [],
      dueDate: GoalDetails?.dueDate,
      keyResults: GoalDetails?.steps,
      percentage: GoalDetails?.tasks?.length ? CalculateGoalAveragePercentageFromTasks(GoalDetails?.tasks) : 0,
      tasks: GoalDetails?.tasks?.map((el) => {
        return {
          title: el?.title,
          dueDate: el?.taskdueDate,
          percentage: el?.percentage,
          description: el?.description,
          assigneeId: el?.assignee[0]?._id,
          workspaceId: el?.workspace[0]?._id,
          participantIds: el?.participants?.map((el) => el?._id),
          qaStatus: el?.qaStatus || null,
          priority: el?.priority || null,
          history: el?.history || [],
          comments: el?.comments?.map((ele) => {
            const commentObj: any = {
              text: ele?.text
            };
            
            // Only add attachments if there are actual attachments
            if (Array.isArray(ele?.attachments) && ele.attachments.length > 0) {
              commentObj.attachments = ele.attachments.map(att => ({
                name: att.name,
                type: att.mimeType ? `.${att.mimeType.split('/')[1]}` : att.type || '',
                url: att.url
              }));
            }
            
            return commentObj;
          }),
        }
      }),
    };
    await addGoalWithTask({ ...submitData }, true);
  };

  useEffect(() => {
    getAllDepartments();
    if (!permission["BCSAdmin"]) {
      dispatch(getRemainingUserBusinessGoalsFetchAction(dispatch));
    } else {
      dispatch(getRemainingBusinessGoalsFetchAction(dispatch));
    }
  }, []);

  useMemo(() => {
    if (DBUser?.length) return
    const pagination = { page: 1, limit: 50 };
    dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
  }, [DBUser])

  const CalculateGoalAveragePercentageFromTasks = (Tasks: any) => {
    let total = Tasks?.length;
    let sum = 0;
    Tasks?.forEach((element: any) => {
      sum += element.percentage;
    });
    return sum / total;
  };

  const handleModalDisplay = () => {
    setGoalAddModal(true);
  };

  const updateGoalDropDownList = (success) => {
    if (success) {
      if (!permission['BCSAdmin']) {
        dispatch(getRemainingUserBusinessGoalsFetchAction(dispatch));
      } else {
        dispatch(getRemainingBusinessGoalsFetchAction(dispatch));
      }
    }
    setGoalAddModal(false)
  }

  const IsTaskDueDateGreater = () => {
    let isDateGreater = false
    let taskWithBoolean = GoalDetails?.tasks?.map((task: any) => {
      if (task?.taskdueDate > GoalDetails?.dueDate) {
        isDateGreater = true
        return { ...task, isError: true }
      }
      return { ...task, isError: false }
    })
    setGoalDetails((prevState) => ({ ...prevState, tasks: taskWithBoolean }));
    return isDateGreater
  }

  return (
    <>
      <div>
        <Heading label="New Goal" variant="heading1" />
        <Row>
          <Col lg={7}>
            <div className={Styles.MainWrapper} id="containerElement">
              <div className={Styles.RightLine}>
                <div className={Styles.PlanMainWrapper}>
                  <div className={Styles.MainHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={ObjectivesImg} alt="headingImg" />
                  </div>
                  <Heading label={"Objective"} variant="heading3" className="graphik-semibold f32" />
                  <TooltipCustom
                    key="objective-tooltip-3"
                    content={<Heading label="Goal that inspire and set direction." variant="HeadingWithRegularFont" />}
                  />
                </div>

                <div className={Styles.SubPlanMainWrapper}>
                  <div className={Styles.SubHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={GoalImg} alt="headingImg" />
                  </div>
                  <div className="w-100">
                    <Heading label="Goal" variant="heading3" className="graphik-medium f24" />
                    <div className="mt-2">
                      {robiData?.goalName ? <div className={Styles.RobiGoalName}>{robiData?.goalName}</div> :
                        <>
                          <SelectCustom
                            value={GoalDetails?.businessGoal?._id ? GoalDetails?.businessGoal : ''}
                            options={business_goals || []}
                            onChange={(e) => {
                              setError((prevState) => ({ ...prevState, businessGoal: { ...prevState?.businessGoal, message: "" } }))
                              setGoalDetails({ ...GoalDetails, "businessGoal": e })
                            }}
                            variant="squared"
                            placeholder={"Select"}
                            addable={permission['performanceGoalsAdmin']}
                            showModal={permission['performanceGoalsAdmin'] ? handleModalDisplay : null}
                            customClass="addJobSelectField selectGoal"
                          />
                          {errors?.businessGoal?.message ? <div className={Styles.ErrorMessage} >{errors?.businessGoal?.message}</div> : null}
                        </>
                      }
                    </div>
                  </div>
                </div>

                <div className={Styles.SubPlanMainWrapper}>
                  <div className={Styles.SubHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={DueDateImg} alt="headingImg" />
                  </div>
                  <div>
                    <div className="w-100 d-flex align-items-center">
                      <Heading label="Due Date" variant="heading3" className="graphik-medium f24" />
                      <label htmlFor="dueDate" className="calenderIconOnly_label" >
                        <input
                          type="date"
                          name="dueDate"
                          id="dueDate"
                          value={GoalDetails?.dueDate}
                          min={getTodayDate()}
                          onChange={(e) => {
                            handleChange(e)
                            setError((prevState) => ({ ...prevState, dueDate: { ...prevState?.dueDate, message: "" } }))
                          }}
                        />
                        <span> <FiCalendar /></span>
                      </label>
                      <div className={Styles.dateInpMain}>
                        <input
                          type="date"
                          className="f18 c-gray mt-1"
                          name="dueDate"
                          value={dateInputFormat(GoalDetails?.dueDate)}
                        />
                      </div>
                    </div>
                    {errors?.dueDate?.message ? <span className={Styles.ErrorMessage} >{errors?.dueDate?.message}</span> : null}
                  </div>
                </div>

                <div className={Styles.PlanMainWrapper}>
                  <div className={Styles.MainHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={KeyResultImg} alt="headingImg" />
                  </div>
                  <Heading label={"Key Results"} variant="heading2" className="graphik-semibold" />
                  <TooltipCustom
                    content={
                      <div>
                        <Heading label="Steps that measure progress towards an objective." variant="HeadingWithRegularFont" />
                        <ul>
                          <li>
                            <p className="f14">
                              <b className="graphik-reg">Binary : </b>
                              <b className="graphik-light">
                                A key result that is definitively complete or incomplete
                              </b>
                            </p>
                            <p className="c-gray graphik-reg-i f14">
                              i.e.:Grow international accounts
                            </p>
                          </li>
                          <li>
                            <p className="f14">
                              <b className="graphik-reg">Number # : </b>
                              <b className="graphik-light">
                                A key result that is measured by a numberic measurement.
                              </b>
                            </p>
                            <p className="c-gray graphik-reg-i f14">
                              i.e., Hire 5 new sales representatives
                            </p>
                          </li>
                          <li>
                            <p className="f14">
                              <b className="graphik-reg">Percent %: </b>
                              <b className="graphik-light">
                                A key result mesured by percentage.
                              </b>
                            </p>
                            <p className="c-gray graphik-reg-i f14">
                              i.e., increase revenue by 25%
                            </p>
                          </li>
                          <li>
                            <p className="f14">
                              <b className="graphik-reg">Dollar $: </b>
                              <b className="graphik-light">
                                A key result that is clearly defined by currency.
                              </b>
                            </p>
                            <p className="c-gray graphik-reg-i f14">
                              i.e.,Sell $100,000 more supplies this quarter
                            </p>
                          </li>
                        </ul>
                      </div>
                    }
                    key="objective-tooltip-4"
                  />
                </div>

                <div className={Styles.SubPlanMainWrapper}>
                  <div className={Styles.SubHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={StepsImg} alt="headingImg" />
                  </div>
                  <div className="w-100">
                    <div className="d-flex align-items-center gap-3">
                      <Heading label="Steps" variant="heading3" className="graphik-medium f24" />
                      <span className="graphik-reg f12 c-gray">(Add up to 5)</span>
                    </div>
                    <div className="mt-2">
                      {GoalDetails?.steps?.map((step, index) => {
                        return (
                          <div className={Styles.StepInputMainWrapper}>
                            <input
                              key={index}
                              type="text"
                              placeholder="What do you want to accomplish?"
                              value={step}
                              onChange={(e) => HandleStepChange(index, e)}
                            />
                            {GoalDetails?.steps?.length === 1 && (
                              <div className={Styles.StepInputDescription}>Add a measurable outcome required to achieve the objective.</div>
                            )}
                            {index !== 0 && (
                              <span className="c-secondary f18 cursor-pointer" onClick={() => HandleStepDelete(index)}><RxCross2 /></span>
                            )}
                          </div>
                        );
                      })}
                      {GoalDetails?.steps?.length < 5 && (
                        <div className={Styles.AddStepButton} onClick={HandleAddNewStep}>Add Key Result +</div>
                      )}
                      {errors?.steps?.message ?
                        <div className={Styles.ErrorMessage} >{errors?.steps?.message}</div>
                        : null
                      }
                    </div>
                  </div>
                </div>
                {permission['tasksAdmin'] ?
                  <div className={Styles.SubPlanMainWrapper}>
                    <div className={Styles.SubHeadingImage}>
                      <img fetchPriority="high" decoding="async"src={DepartmentImg} alt="headingImg" />
                    </div>
                    <div className="w-100">
                      <Heading label="Departments" variant="heading3" className="graphik-medium f24" />
                      <div className="mt-2">
                        <SelectOne
                          value={GoalDetails?.departments}
                          options={departments || []}
                          placeholder={"Add the leadership teams responsible for reaching the objective."}
                          onChange={(e: any) => {
                            setError((prevState) => ({ ...prevState, departments: { ...prevState?.departments, message: "" } }))
                            setGoalDetails({ ...GoalDetails, "departments": e })
                          }}
                          multiple={true}
                          // renderSelectedBelow={true}
                          variant="squared"
                          customClasses="multipleLineSelectInput"
                        />
                        {errors?.departments?.message ?
                          <div className={Styles.ErrorMessage} >{errors?.departments?.message}</div>
                          : null
                        }
                      </div>
                    </div>
                  </div>
                  : null}

                <div className={Styles.PlanMainWrapper}>
                  <div className={Styles.MainHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={InitiativesImg} alt="headingImg" />
                  </div>
                  <Heading label={"Initiatives"} variant="heading2" className="graphik-semibold" />
                  <TooltipCustom
                    content={<Heading label="Task required to drive the progress of key results." variant="HeadingWithRegularFont" />}
                    key="objective-tooltip-5" />
                </div>

                <div className={Styles.SubPlanMainWrapper}>
                  <div className={Styles.SubHeadingImage}>
                    <img fetchPriority="high" decoding="async"src={TasksImg} alt="headingImg" />
                  </div>
                  <div className="w-100 d-flex align-items-center gap-2">
                    <Heading label="Task" variant="heading3" className="graphik-medium f24" />
                    <span className="c-primary f22 cursor-pointer">
                      <RiAddFill onClick={() => setShowCreateCanvas(true)} />
                    </span>
                  </div>
                </div>

                <div className={Styles.SubPlanMainWrapper}>
                  <div className={Styles.SubHeadingImage} />
                  <div className="w-100">
                    {GoalDetails?.tasks?.map((task, index) => {
                      return (
                        <SecondaryTaskCard
                          key={task?._id}
                          onEdit={() => handleSelectTask(task, index)}
                          taskBussinessGoal={GoalDetails?.businessGoal?.title ? GoalDetails?.businessGoal?.title : "No Goal Selected"}
                          dueDate={task?.dueDate}
                          progress={task?.percentage ? task?.percentage : 0}
                          taskAssignee={task?.assignee[0]}
                          taskName={task?.title}
                          isError={task?.isError}
                          taskDescription={stripHtmlTags(task?.description)}
                          showAssignee={!permission["tasksAdmin"] ? false : true}
                          setProgressBarUi={true}
                        />);
                    })}
                    <Button
                      label="Create Goal"
                      onClick={CreateGoalSubmit}
                      variant="filled"
                      color="secondary"
                      className="px-5 py-1"
                      isLoading={createStatus === "pending"}
                      disable={CreateGoalButtonDisable}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <div className={Styles.GoalImageMainwrapper}>
              <img fetchPriority="high" decoding="async"loading="lazy" src={NewGoalimg} alt="team" />
            </div>
            <div className={Styles.OKRFrameworkDescriptionMain}>
              <Heading label="OKR Framework" variant="heading2" />
              {stepsData?.map((el, index) => {
                return (
                  <>
                    <div key={index} className={Styles.OKRPoint}>
                      {index <= 1 && <div className={`${Styles.Ri}`}></div>}
                      <div className={Styles.arrowCOnnect}>
                        <img fetchPriority="high" decoding="async"loading="lazy" src={el?.image} alt="okr_image" />
                      </div>
                      <div className={Styles.OKRDescription}>{el?.description}</div>
                    </div>
                  </>
                );
              })}
            </div>
          </Col>
        </Row>
      </div>

      <CreateCanvas
        show={ShowCreateCanvas}
        setShow={setShowCreateCanvas}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={setSelectedParticipants}
        selectedAssignee={selectedAssignee}
        setSelectedAssignee={setSelectedAssignee}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        setCanvasFormData={setCanvasFormData}
        CanvasFormData={CanvasFormData}
        setGoalDetails={setGoalDetails}
        GoalDetails={GoalDetails}
        setDescription={setDescription}
        description={description}
        comments={comments}
        setComments={setComments}
        goalType={permission['tasksAdmin'] ? "ORGANIZATION" : "EMPLOYEE"}

      />
      <EditCanvas
        show={ShowEditCanvas}
        setShow={setShowEditCanvas}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={setSelectedParticipants}
        selectedAssignee={selectedAssignee}
        setSelectedAssignee={setSelectedAssignee}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        setCanvasFormData={setCanvasFormData}
        CanvasFormData={CanvasFormData}
        setGoalDetails={setGoalDetails}
        GoalDetails={GoalDetails}
        setDescription={setDescription}
        description={description}
        comments={comments}
        setComments={setComments}
        goalType={permission['tasksAdmin'] ? "ORGANIZATION" : "EMPLOYEE"}

      />
      <CreateNewGoalModal
        show={GoalAddModal}
        onHide={updateGoalDropDownList}
      />

    </>
  );
};

export default CreateGoal;