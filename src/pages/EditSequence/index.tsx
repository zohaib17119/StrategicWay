import React, { useEffect, useMemo, useState } from "react";
import Heading from "src/components/common/Heading";
import { IUser } from "src/types/auth";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import { useSearchParams } from "react-router-dom";
import Button from "src/components/common/Button";
import { useSeqeunce } from "src/hooks/form/useSeqeunce";
import SequenceTaskCard from "src/components/SequenceTaskCard";
import EditSequenceCanvas from "src/components/TaskOffCanvas/EditSequenceCanvas";
import { Table } from "react-bootstrap";
import { useRobiAi } from "src/hooks/useRobiAi";
import ContactTable from "./components/ContactTable";
import { SequenceStep } from "src/constants/SequenceSteps";
import Loading from "src/components/Loading";
import { dateTimeInputFormat, getTodayDateTimeWithOneHour } from "src/utils/date";
import { SequenceEditSubmitBody } from "src/utils/SequenceObjectsManipulation";
import moment from "moment";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { toast } from "react-toastify";
import SelectOne from "src/components/common/Form/SelectOne";
import SequenceEmailTemplate from "src/components/common/SequenceEmailTemplate";
import { useCareerSite } from "src/hooks/form/useCareerSite";
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import { EditTaskData } from "src/store/apps/Goals";
import SequenceSystemPromptEditor from "src/components/common/SequenceSystemPromptEditor";
import { FaPlus } from "react-icons/fa6";
import CreateSequenceCanvas from "src/components/TaskOffCanvas/CreateSequenceCanvas";
import { getAllUsersIncludingMyProfile } from 'src/store/apps/auth'
import { useAuth } from "src/hooks/useAuth";
import CommonModal from "src/components/Modals/CommonModal";
import ArchiveModalComponent from "src/components/ArchiveModalComponent";

interface Validation {
  value: any;
  message: string;
}

interface Validations {
  sequenceName: Validation;
}

const EditSequence = () => {
  const [param] = useSearchParams()
  const dispatch = useDispatch<AppDispatch>();
  let SequenceId = param.get("id")
  const { sequence, isDetailFetching, isDetailLoading, refetchDetail, updateSequence } = useSeqeunce(SequenceId ? { detailId: SequenceId } :{});
  const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
  const { getCloneVoices, store: { cloneVoices } } = useRobiChatBot();
  const { store: { careerSites } } = useCareerSite(null)
  const { permission, user } = useAuth();
  const languageOptions = [{ _id: "1", label: "English", value: "english" }];
  const [ShowCreateCanvas, setShowCreateCanvas] = useState(false)
  const { SelectedPeoplesForSequence, setSelectedPeoplesForSequence } = useRobiAi()
  const [SequenceFormDetails, setSequenceFormDetail] = useState({
    sequenceName: "",
    status: "",
    tasks: []
  })
  const [selectedParticipants, setSelectedParticipants] = useState<IUser[]>([]);
  const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
  const [CanvasFormData, setCanvasFormData] = useState({
    performanceGoal: { _id: "", value: "", label: "", title: "", description: "", },
    title: "",
    dueDate: getTodayDateTimeWithOneHour(),
    taskdueDate: getTodayDateTimeWithOneHour(),
    percentage: 0,
    comments: [],
    SequenceStep: {
      id: null,
      name: "",
      value: "",
    }
  })
  const [SequenceDeletePeopesArray, setSequenceDeletePeopesArray] = useState([])
  const [SequenceDeletedTaskArray, setSequenceDeletedTaskArray] = useState([])
  const [ShowEditCanvas, setShowEditCanvas] = useState(false)
  const [selectedWorkspace, setSelectedWorkspace] = useState([]);
  const [description, setDescription] = useState("")
  const [comments, setComments] = useState([]);
  const [editorStates, setEditorStates] = useState({});
  const [robiSettingsStates, setRobiSettingsStates] = useState({});
  const [voices, setVoices] = useState([])
  const [sites, setSites] = useState([])
  const [showRemoveStepModal, setShowRemoveStepModal] = useState(false);
  const [pendingRemoveStep, setPendingRemoveStep] = useState<any>(null);
  const [metaData, setMetaData] = useState({
    callType: "",
    consultantName: "",
    consultantPhoneNumber: {
      id: "",
      number: "",
      orgId: "",
      provider: ""
    },
    emailTemplate: "",
    consultantFirstMessage: "",
    consultantVoicemailMessage: "",
    systemPrompt: "",
    consultantVoice: {
      id: null,
      value: null,
      name: null
    },
    consultantLanguage: {
      id: null,
      value: null,
      name: null
    },
    site: {
      id: null,
      value: null,
      name: null
    }
  })

  const validations: Validations = {
    sequenceName: { value: SequenceFormDetails?.sequenceName, message: "Please Enter Sequence Name" },
  };

  const [errors, setError] = useState<any>({
    sequenceName: { message: "" },
  });

  const toggleEditor = (index) => {
    setEditorStates((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const openRobiSettings = (index, data) => {
    setMetaData(data);
    setRobiSettingsStates({
      [index]: true,
    });
  };
  const closeRobiSettings = (index) => {
    setRobiSettingsStates({
      [index]: false,
    });
  };

  const handleSelectTask = (item: any, index: any) => {
    const obj = {
      ...(item?._id ? { _id: item?._id, } : {}),
      index: index,
      title: item?.title,
      performanceGoal: item?.performancegoal,
      dueDate: dateTimeInputFormat(item?.performancegoal?.dueDate),
      taskdueDate: moment.utc(item?.dueDate).local().format('YYYY-MM-DDTHH:mm'),
      oldDueDate: moment.utc(item?.dueDate).local().format('YYYY-MM-DDTHH:mm'),
      percentage: item?.percentage,
      comments: item?.comments,
      sequenceStepMeta: item?.sequenceStepMeta,
      SequenceStep: {
        id: item?.SequenceStep?.id,
        name: item?.SequenceStep?.name,
        value: item?.SequenceStep?.value,
      },
      sequenceStatus: sequence?.status
    }
    setDescription(item?.description ?? "")
    setComments(item?.comments?.map((el) => {
      return {
        ...el,
        isOld: true,
        createdAt: moment(el?.createdAt)?.format("MM-DD-YYYY hh:mm a")
      }
    }) ?? [])
    setShowEditCanvas(true);
    setCanvasFormData(obj)
    setSelectedWorkspace(item?.workspace ?? [])
    setSelectedParticipants(item.participants ?? []);
    setSelectedAssignee(item.assignee ?? []);
  };

  const handleRemoveSequenceStep = (task: any,) => {
    setSequenceDeletedTaskArray([...SequenceDeletedTaskArray, task?._id])
    setSequenceFormDetail((prevState) => ({ ...prevState, tasks: SequenceFormDetails?.tasks?.filter((el) => el?._id !== task?._id) }));
  };

  const handleRemovePeopleFromSequence = (people: any) => {
    if (people?.id && people?.isNew === false) {
      const CheckForDelete = SequenceDeletePeopesArray?.find((el) => el === people?.id)
      if (!CheckForDelete) {
        setSequenceDeletePeopesArray([...SequenceDeletePeopesArray, people?.id])
      }
    };
    setSelectedPeoplesForSequence(SelectedPeoplesForSequence?.filter((el) => el?.id !== people?.id));
  };

  const HandleStatusChange = (contactId) => {
    const isContactNew = SelectedPeoplesForSequence?.some((el) => el?.id === contactId?.id && el?.isNew);
    if (isContactNew) return;
    const isContactUpdated = SelectedPeoplesForSequence?.some((el) => el?.id === contactId?.id && el?.updated && !el?.isNew);
    const updatedList = SelectedPeoplesForSequence?.map((contact) => contact.id === contactId?.id ? { ...contact, isChecked: !contact.isChecked, updated: isContactUpdated ? false : true, } : contact);
    setSelectedPeoplesForSequence(updatedList);
  };

  const HandleUpdateSequence = async () => {
    const newErrors = { ...errors };


    Object?.keys(validations)?.forEach((field) => {
      if (!validations[field]?.value || !validations[field]?.value?.length) {
        newErrors[field] = { message: validations[field]?.message };
      } else {
        newErrors[field] = { message: "" };
      }
    });

    if (Object?.keys(newErrors)?.some(key => newErrors[key].message)) return setError(newErrors);
    if (!SequenceFormDetails?.tasks?.length) return toast.error("Please create at least 1 sequence step...")
    if (!SelectedPeoplesForSequence?.length) return toast.error("Please select at least 1 prospect...")

    let body = await SequenceEditSubmitBody(SequenceFormDetails, SelectedPeoplesForSequence, SequenceDeletedTaskArray, SequenceDeletePeopesArray)
    body = { ...body, status: body.status === "COMPLETED" ? "ACTIVE" : body.status }
    await updateSequence(body, SequenceId, '/sequence')
  }

  const IsPerforamceGoalExist = () => {
    let isDateGreater = false
    let taskWithBoolean = SequenceFormDetails?.tasks?.map((task: any) => {
      if (!task?.performanceGoal?._id) {
        isDateGreater = true
        return { ...task, isError: true }
      }
      return { ...task, isError: false }
    })
    setSequenceFormDetail((prevState) => ({ ...prevState, tasks: taskWithBoolean }));
    return isDateGreater
  }

  useEffect(() => {
    getCloneVoices({ type: '', });
  }, []);

  useEffect(() => {
    // @ts-ignore
    if (cloneVoices?.data?.cloned_voices || cloneVoices?.data?.playht_voices) {
      // @ts-ignore
      setVoices([...cloneVoices?.data?.cloned_voices?.map((el) => { return { ...el, value: el?.name } }), ...cloneVoices?.data?.playht_voices?.map((el) => { return { ...el, value: el?.name } })])
    }
    // @ts-ignore
  }, [cloneVoices?.data])

  useEffect(() => {
    if (!careerSites?.length) return
    setSites(careerSites?.map((el) => {
      return {
        id: el?.template_id,
        name: el?.site_domain,
        value: el?.site_domain
      }
    }))
  }, [careerSites])



  const taskConsultantOnChange = (e, elemName = null) => {
    setMetaData((prev) => ({
      ...prev,
      [elemName || e.target.name]: elemName ? e : e.target.value,
    }));
  };

  const handleEmailToTask = (emailTemplate: any, index: number, task: any) => {
    setEditorStates({});
    const UpdateData = {
      title: task?.title,
      dueDate: task?.dueDate,
      percentage: task.percentage,
      performanceGoalId: task?.performanceGoalId,
      sequenceStepMeta: emailTemplate
    }

    dispatch(EditTaskData({ id: task?._id, UpdateData })).then(() => {
      refetchDetail()
    });
  }

  const HandleCallSettingSave = (task) => {
    setRobiSettingsStates({});
    const UpdateData = {
      ...(metaData?.callType === "WebBound" ? {
        sequenceStepMeta: metaData
      } : {
        sequenceStepMeta: { ...metaData, site: { id: null, name: null, value: null } }
      }),
      title: task?.title,
      dueDate: task?.dueDate,
      percentage: task.percentage,
      performanceGoalId: task?.performanceGoalId,
    }

    dispatch(EditTaskData({ id: task?._id, UpdateData })).then(() => {
      refetchDetail()
    });
  };

  useEffect(() => {
    if (!isDetailFetching && SequenceId && Object?.keys(sequence)?.length) {
      setSequenceFormDetail({
        sequenceName: sequence?.name || "",
        status: sequence?.status,
        tasks: sequence?.tasks?.map((el) => {
          const step = SequenceStep?.filter((e) => e?.value === el?.sequenceStep,)
          return {
            ...el,
            assignee: el?.participants?.filter((el) => el?.type === "Assignee"),
            participants: el?.participants?.filter((el) => el?.type !== "Assignee"),
            SequenceStep: step[0],
          }
        }) || []
      })
      setSelectedPeoplesForSequence(sequence?.contacts?.map((el) => {
        return {
          ...el,
          // @ts-ignore
          id: el?._id,
          // @ts-ignore
          photo_url: el?.profilePicUrl,
          // @ts-ignore
          headline: el?.jobTitle,
          isNew: false,
          isChecked: el?.status === "PAUSED" ? false : true,
        }
      }))
    }
    return () => {
      setSelectedPeoplesForSequence([])
    }

  }, [SequenceId, sequence])

  useMemo(() => {
    if (DBUser?.length) return
    const pagination = { page: 1, limit: 50 };
    dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
  }, [DBUser])

  return (
    <Loading loaded={!isDetailLoading} loaderContainerClass="loaderContainerStyle" loaderWrapperClass="" >
      <div className={"mt-3"}>
        <Heading label="Engagement" variant="heading1" />
        <div className={Styles.SequenceDetailMainWrapper}>
          <Heading label="Sequence Name" variant="heading3" customClasses="f28 mt-3" color="secondary" />
          <input type="text" disabled={!permission["sequencesAdmin"]} name="sequenceName" className={Styles.FieldInput} value={SequenceFormDetails?.sequenceName} placeholder="Sequence Name..." onChange={(e) => setSequenceFormDetail({ ...SequenceFormDetails, [e.target.name]: e.target.value })} />
          <div className={Styles.SequenceCardMainWrapper}>
            <div className="mt-3 mb-1">
              <Heading label="Sequence Tasks" variant="heading3" customClasses="f28" color="secondary" />
            </div>
            {SequenceFormDetails?.tasks?.length > 0 ? SequenceFormDetails?.tasks?.map((task, index) => {
              return (
                <React.Fragment key={index}>
                  <div className={Styles.TaskMain}>
                    <div className="d-flex w-100 gap-3 align-items-center">
                      <div className={Styles.TaskNumbers}>
                        <p>{index + 1}</p>
                      </div>
                      <div className="flex-grow-1">
                        <SequenceTaskCard
                          key={index}
                          onEdit={() => handleSelectTask({ ...task, businessGoal: {} }, index)}
                          GoalName={task?.performancegoal?.title}
                          GoalTitle={task?.title}
                          SequenceName={task?.SequenceStep?.name}
                          dueDate={task?.dueDate}
                          progress={task?.percentage ? task?.percentage : 0}
                          assignee={task?.assignee}
                          status={task?.status}
                        />
                      </div>
                      {permission["sequencesAdmin"] ?
                        <div className={Styles.removeBtn}>
                          <span onClick={() => {
                            setPendingRemoveStep(task);
                            setShowRemoveStepModal(true);
                          }}>
                            <RxCross2 />
                          </span>
                        </div>
                        : null}
                    </div>
                    {task?.SequenceStep?.value === "AUTOMATIC_EMAIL" ? (
                      <>
                        <p className="text-right c-gray f14 graphik-reg">
                          <strong>Robi</strong> will send an email to each contact on <strong> {moment.utc(task?.dueDate).local().format("DD/MM/YYYY")}</strong> at <strong>{moment.utc(task?.dueDate).local().format("hh:mm A")} ({new Intl.DateTimeFormat().resolvedOptions().timeZone}). </strong>
                          <span onClick={() => toggleEditor(index)} className="c-primary cursor-pointer graphik-medium" >
                            {editorStates[index] ? "Cancel" : "Check Email Template"}
                          </span>
                        </p>
                        {editorStates[index] && <SequenceEmailTemplate index={index} handleEmailToTask={handleEmailToTask} EmailData={task?.sequenceStepMeta} task={task} />}
                      </>
                    ) : task?.SequenceStep?.value === "PHONE_CALL" ? (
                      <>
                        <p className="text-right c-gray f14 graphik-reg">
                          <strong>Robi</strong> will call each contact on <strong> {moment.utc(task?.dueDate).local().format("DD/MM/YYYY")}</strong> at <strong>{moment.utc(task?.dueDate).local().format("hh:mm A")} ({new Intl.DateTimeFormat().resolvedOptions().timeZone}). </strong>
                          {robiSettingsStates[index] ?
                            <span onClick={() => closeRobiSettings(index)} className="c-primary cursor-pointer graphik-medium">Cancel</span>
                            :
                            <span onClick={() => openRobiSettings(index, task?.sequenceStepMeta)} className="c-primary cursor-pointer graphik-medium">Check Robi Settings</span>}
                        </p>
                        {robiSettingsStates[index] && (
                          <>
                            <SequenceSystemPromptEditor value={metaData?.systemPrompt} setValue={setMetaData} />
                            <div className={Styles.robiSettings}>
                              <div className="d-flex flex-column gap-2">
                                <input type="text" disabled={!permission["sequencesAdmin"]} value={metaData?.consultantName} className={Styles.RobiConsultantName} placeholder="Consultant Name" name="consultantName" onChange={(e) => taskConsultantOnChange(e)} />
                                <input type="text" disabled={!permission["sequencesAdmin"]} value={metaData?.consultantFirstMessage} className={Styles.RobiConsultantNumber} placeholder="First Message" name="consultantFirstMessage" onChange={(e) => taskConsultantOnChange(e)} />
                                <input type="text" disabled={!permission["sequencesAdmin"]} value={metaData?.consultantVoicemailMessage} className={Styles.RobiConsultantNumber} placeholder="Voicemail Message" name="consultantVoicemailMessage" onChange={(e) => taskConsultantOnChange(e)} />
                                <input type="text" disabled value={metaData?.consultantPhoneNumber?.number} className={Styles.RobiConsultantNumber} placeholder="Phone Number" name="consultantPhoneNumber" onChange={(e) => taskConsultantOnChange(e)} />
                                <div className={Styles.RobiCallRadioButton}>
                                  {/* <div className="d-flex align-items-center gap-2">
                                    <input type="radio" id="Inbound" value="Inbound" checked={metaData?.callType === "Inbound"} name="callType" onChange={(e) => taskConsultantOnChange(e)} />
                                    <label htmlFor="Inbound" >Inbound</label>
                                  </div> */}
                                  <div className="d-flex align-items-center gap-2">
                                    <input disabled={!permission["sequencesAdmin"]} type="radio" id="Outbound" value="Outbound" checked={metaData?.callType === "Outbound"} name="callType" onChange={(e) => taskConsultantOnChange(e)} />
                                    <label htmlFor="Outbound">Outbound</label>
                                  </div>
                                  {/* <div className="d-flex align-items-center gap-2">
                                    <input type="radio" id="WebBound" value="WebBound" checked={metaData?.callType === "WebBound"} name="callType" onChange={(e) => taskConsultantOnChange(e)} />
                                    <label htmlFor="WebBound">WebBound</label>
                                  </div> */}
                                </div>
                              </div>
                              <div className={`w-25 my-3`}>
                                <SelectOne
                                  value={metaData?.consultantVoice?.value ? metaData?.consultantVoice : null}
                                  options={voices || []}
                                  placeholder='Select a voice'
                                  customClasses="createTaskPlaceHolder my-2"
                                  onChange={(e) => taskConsultantOnChange(e, "consultantVoice")}
                                  disabled={!permission["sequencesAdmin"]}
                                />
                                <SelectOne
                                  value={metaData?.consultantLanguage?.value ? metaData?.consultantLanguage : null}
                                  onChange={(e) => taskConsultantOnChange(e, "consultantLanguage")}
                                  options={languageOptions}
                                  placeholder={"Language"}
                                  customClasses="createTaskPlaceHolder mb-2"
                                  disabled={!permission["sequencesAdmin"]}
                                />
                                {/* {metaData?.callType === "WebBound" ?
                                  <SelectOne
                                    value={metaData?.site?.value ? metaData?.site : null}
                                    options={sites || []}
                                    placeholder='Choose Site'
                                    customClasses="createTaskPlaceHolder my-2"
                                    onChange={(e) => taskConsultantOnChange(e, "site")}
                                  />
                                  : null} */}
                              </div>
                            </div>
                            {permission["sequencesAdmin"] ?
                              <div className="d-flex justify-content-end">
                                <Button variant="secondary" label={"Save"} onClick={() => HandleCallSettingSave(task)} />
                              </div>
                              : null}

                          </>

                        )}
                      </>
                    ) : null}
                  </div>
                </React.Fragment>
              );
            }) : <div className={Styles.NotFound}>No Sequence Step Created...</div>}
          </div>
          {permission["sequencesAdmin"] ?
            <div className={Styles.stepBtn}>
              <Button iconLocation="before" icon={<FaPlus />} label="Add a Step" onClick={() => setShowCreateCanvas(true)} />
            </div>
            : null}
          <Heading label="Contacts" variant="heading3" customClasses="mt-3 c-secondary f28" />
          <div className={`${Styles.TableMainWrapper} px-3 mt-4 w-100`}>
            <Table className={`${Styles.table}`}>
              <tbody>
                {SelectedPeoplesForSequence?.map((data) => {
                  return <ContactTable Styles={Styles} data={data} handleRemovePeopleFromSequence={handleRemovePeopleFromSequence} HandleStatusChange={HandleStatusChange} />
                })}
              </tbody>
            </Table>
          </div>
        </div>
        {permission["sequencesAdmin"] ?
          <div className={Styles.activateBtn}>
            <Button variant="secondary" label={"Edit Sequence"} onClick={() => HandleUpdateSequence()} />
          </div>
          : null}

        <EditSequenceCanvas
          refetch={() => {
            refetchDetail()
          }
          }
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
          setGoalDetails={setSequenceFormDetail}
          GoalDetails={SequenceFormDetails}
          setDescription={setDescription}
          description={description}
          comments={comments}
          setComments={setComments}
          sequenceStatus={sequence?.status}
        />
        <CreateSequenceCanvas
          refetch={() => {
            refetchDetail()
          }
          }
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
          setGoalDetails={setSequenceFormDetail}
          GoalDetails={SequenceFormDetails}
          setDescription={setDescription}
          description={description}
          comments={comments}
          setComments={setComments}
          sequenceId={SequenceId}
          sequenceStatus={sequence?.status}

        />
        <CommonModal
          show={showRemoveStepModal}
          setShow={setShowRemoveStepModal}
          Component={
            <ArchiveModalComponent
              buttonText="Remove Step"
              customText="You are removing the sequence step with a title of"
              setShow={setShowRemoveStepModal}
              title={pendingRemoveStep?.title || "this step"}
              onSubmit={() => {
                if (pendingRemoveStep) {
                  handleRemoveSequenceStep(pendingRemoveStep);
                  setPendingRemoveStep(null);
                }
                setShowRemoveStepModal(false);
              }}
            />
          }
        />

      </div>
    </Loading >
  );
};

export default EditSequence;
