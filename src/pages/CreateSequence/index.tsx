import React, { useEffect, useMemo, useState } from "react";
import Heading from "src/components/common/Heading";
import { IUser } from "src/types/auth";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import { GrMenu } from "react-icons/gr";
import Button from "src/components/common/Button";
import { FaPlus } from "react-icons/fa6";
import { useSeqeunce } from "src/hooks/form/useSeqeunce";
import CreateSequenceCanvas from "src/components/TaskOffCanvas/CreateSequenceCanvas";
import SequenceTaskCard from "src/components/SequenceTaskCard";
import EditSequenceCanvas from "src/components/TaskOffCanvas/EditSequenceCanvas";
import { Col, Row, Table } from "react-bootstrap";
import { useRobiAi } from "src/hooks/useRobiAi";
import { toast } from "react-toastify";
import ContactTable from "./components/ContactTable";
import Loading from "src/components/Loading";
import { htmlToCleanText, InitialSystemPrompt, SequenceCreateSubmitBody } from "src/utils/SequenceObjectsManipulation";
import { dateTimeInputFormat, getTodayDateWithOneHour } from "src/utils/date";
import moment from "moment";
import { SequenceInitialTask } from "src/constants/SequenceInitialTask";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import SelectOne from "src/components/common/Form/SelectOne";
import SequenceEmailTemplate from "src/components/common/SequenceEmailTemplate";
import { useCareerSite } from "src/hooks/form/useCareerSite";
import { AppDispatch, useAppSelector } from "src/store";
import { getAllUsersIncludingMyProfile } from "src/store/apps/auth";
import { useDispatch } from "react-redux";
import { domainConfig } from "src/hooks/useDomainConfig";
import SequenceSystemPromptEditor from "src/components/common/SequenceSystemPromptEditor";
import Search from "src/components/common/Search";
import { useAuth } from "src/hooks/useAuth";

interface Validation {
  value: any;
  message: string;
}

interface Validations {
  sequenceName: Validation;
  performanceGoal?: Validation;
}

const CreateSequence = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { createSequence, isCreating } = useSeqeunce()
  const { SelectedPeoplesForSequence, setSelectedPeoplesForSequence } = useRobiAi()
  const { getCloneVoices, store: { cloneVoices } } = useRobiChatBot();
  const { store: { careerSites } } = useCareerSite(null)
  const { permission, user } = useAuth();
  const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
  const languageOptions = [{ _id: "1", label: "English", value: "english" }];
  const [ShowCreateCanvas, setShowCreateCanvas] = useState(false)
  const [ShowEditCanvas, setShowEditCanvas] = useState(false)
  const [searchText, setSearchText] = useState("");
  const [SequenceFormDetails, setSequenceFormDetail] = useState({
    sequenceName: "",
    tasks: SequenceInitialTask
  })

  const [CanvasFormData, setCanvasFormData] = useState({
    performanceGoal: { _id: "", value: "", label: "", title: "", description: "", },
    title: "",
    dueDate: getTodayDateWithOneHour(),
    taskdueDate: getTodayDateWithOneHour(),
    percentage: 0,
    comments: [],
    SequenceStep: {
      id: "",
      name: "",
      value: "",
    }
  })

  const [selectedParticipants, setSelectedParticipants] = useState<IUser[]>([])
  const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState([]);
  const [description, setDescription] = useState("")
  const [comments, setComments] = useState([]);
  const [editorStates, setEditorStates] = useState({});
  const [robiSettingsStates, setRobiSettingsStates] = useState({});
  const [voices, setVoices] = useState([])
  const [sites, setSites] = useState([])

  const [metaData, setMetaData] = useState({
    callType: "",
    consultantName: "Robi",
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
    subject: "",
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
    performanceGoal: { message: "" },
  });

  const toggleEditor = (index) => {
    setEditorStates((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const openRobiSettings = (index, data) => {
    if (!data?.consultantVoice?.id) {
      const firstopt = voices[0]
      const newopt = {
        value: firstopt?._id,
        label:
          firstopt?.title ||
          firstopt?.name ||
          firstopt?.jobTitle ||
          firstopt?.applicantName ||
          firstopt?.firstName ||
          firstopt?.lastName ||
          firstopt?.type ||
          firstopt?.fileName ||
          firstopt?.first_name,
        image: firstopt?.image,
        logo: firstopt?.meta?.logos ? firstopt?.meta?.logos[0]?.href : '',
        ...firstopt,
      }


      const firstoptlanguage = languageOptions[0]
      const newoptlang = {
        value: firstoptlanguage?._id,
        ...firstoptlanguage,
      }

      setMetaData({ ...data, consultantVoice: newopt, consultantLanguage: data?.consultantLanguage?.value ? data?.consultantLanguage : newoptlang });

    } else {

      setMetaData(data);
    }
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
      performanceGoal: item?.performanceGoal,
      dueDate: item?.dueDate,
      taskdueDate: dateTimeInputFormat(item?.taskdueDate),
      percentage: item?.percentage,
      comments: item?.comments,
      sequenceStepMeta: item?.sequenceStepMeta,
      SequenceStep: {
        id: item?.SequenceStep?.id,
        name: item?.SequenceStep?.name,
        value: item?.SequenceStep?.value,
      },

    }
    setDescription(item?.description ?? "")
    setComments(item?.comments?.map((el) => {
      return {
        ...el,
        createdAt: moment(el?.createdAt)?.format("MM-DD-YYYY hh:mm a")
      }
    }) ?? [])
    setShowEditCanvas(true);
    setCanvasFormData(obj)
    setSelectedWorkspace(item?.workspace ?? [])
    setSelectedParticipants(item.participants ?? []);
    setSelectedAssignee(item.assignee ?? []);
    setError((prevState) => {
      const updatedErrors = { ...prevState };
      delete updatedErrors?.performanceGoal;
      return updatedErrors;
    });

    let taskWithBoolean = SequenceFormDetails?.tasks?.map((task: any, TaskIndex: number) => {
      if (TaskIndex === index) {
        return { ...task, isError: false }
      }
      return { ...task }
    })
    setSequenceFormDetail((prevState) => ({ ...prevState, tasks: taskWithBoolean }));
  };

  const handleRemoveSequenceStep = (taskIndex: any,) => {
    setSequenceFormDetail((prevState) => ({ ...prevState, tasks: SequenceFormDetails?.tasks?.filter((el, index) => index !== taskIndex) }));
  };

  const handleRemovePeopleFromSequence = (people: any) => {
    setSelectedPeoplesForSequence(SelectedPeoplesForSequence?.filter((el) => el?.id !== people?.id));
  };

  const HandleCreateSequence = async () => {
    const newErrors = { ...errors };

    let CheckPerformanceGoal = IsPerforamceGoalExist()

    if (CheckPerformanceGoal) {
      const errorMessage = "Performance Goal Required"
      validations.performanceGoal = { value: false, message: errorMessage };
    }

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
    const body = await SequenceCreateSubmitBody(SequenceFormDetails, SelectedPeoplesForSequence,)
    await createSequence(body, "/sequence")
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
    if (!voices?.length) {
      getCloneVoices({ type: '', });
    }
    if (voices?.length && metaData?.consultantVoice?.id == null) {
      const firstopt = voices[0]
      const newopt = {
        value: firstopt?._id,
        label:
          firstopt?.title ||
          firstopt?.name ||
          firstopt?.jobTitle ||
          firstopt?.applicantName ||
          firstopt?.firstName ||
          firstopt?.lastName ||
          firstopt?.type ||
          firstopt?.fileName ||
          firstopt?.first_name,
        image: firstopt?.image,
        logo: firstopt?.meta?.logos ? firstopt?.meta?.logos[0]?.href : '',
        ...firstopt,
      }
      taskConsultantOnChange(newopt, "consultantVoice")
    }
    if (!metaData?.consultantLanguage?.value) {

      const firstopt = languageOptions[0]
      const newopt = {
        value: firstopt?._id,
        ...firstopt,
      }
      taskConsultantOnChange(newopt, "consultantLanguage")
    }
  }, [voices]);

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

  useEffect(() => {
    return () => {
      setSelectedPeoplesForSequence([])
    }
  }, [])
  const filteredContacts = useMemo(() => {
    if (!searchText) return SelectedPeoplesForSequence;
    const searchLower = searchText.toLowerCase().trim();

    // Search across multiple fields
    return SelectedPeoplesForSequence?.filter((contact) =>
      contact?.name?.toLowerCase().includes(searchLower) ||
      contact?.email?.toLowerCase().includes(searchLower) ||
      contact?.phoneNumber?.toLowerCase().includes(searchLower) ||
      contact?.jobTitle?.toLowerCase().includes(searchLower) ||
      contact?.organization?.name?.toLowerCase().includes(searchLower) ||
      contact?.location?.city?.toLowerCase().includes(searchLower) ||
      contact?.location?.state?.toLowerCase().includes(searchLower) ||
      contact?.location?.country?.toLowerCase().includes(searchLower)
    );
  }, [SelectedPeoplesForSequence, searchText]);

  useMemo(() => {
    if (DBUser?.length) return
    const pagination = { page: 1, limit: 50 };
    dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
  }, [DBUser])

  const taskConsultantOnChange = (e, elemName = null) => {
    setMetaData((prev) => ({
      ...prev,
      [elemName || e.target.name]: elemName ? e : e.target.value,
    }));
  };

  const handleEmailToTask = (emailTemplate: any, index: number) => {
    let Tasks = [...SequenceFormDetails?.tasks]
    // @ts-ignore
    Tasks[index].sequenceStepMeta = emailTemplate
    setSequenceFormDetail({ ...SequenceFormDetails, tasks: Tasks })
    setEditorStates({})
  }

  const HandleCallSettingSave = (index) => {
    let Tasks = [...SequenceFormDetails?.tasks];
    if (metaData?.callType === "WebBound") {
      Tasks[index].sequenceStepMeta = metaData;
    } else {
      Tasks[index].sequenceStepMeta = { ...metaData, site: { id: null, name: null, value: null } };
    }
    setSequenceFormDetail({ ...SequenceFormDetails, tasks: Tasks });
    setRobiSettingsStates({});
  };

  useEffect(() => {
    if (!user.business.phone?.number) return
    const updatedTasks = SequenceFormDetails?.tasks?.map((el) => {
      if (el?.SequenceStep?.value === "PHONE_CALL") {
        return {
          ...el,
          sequenceStepMeta: {
            ...el.sequenceStepMeta,
            callType: "Outbound",
            consultantName: "Robi",
            consultantPhoneNumber: user?.business?.phone,
            systemPrompt: InitialSystemPrompt,
            formattedPrompt: htmlToCleanText(InitialSystemPrompt),
            consultantFirstMessage: `Hi! This is Robi from ${domainConfig.brandName}. I'm reaching out to assist you today. Let's get started.`,
            consultantVoicemailMessage: `Hey, this is Robi from ${domainConfig.brandName}. Just giving you a quick call. No rush — feel free to reach out when you're ready, or I'll check back in later. Take care!`,
          }
        };
      }
      if (el?.SequenceStep?.value === "AUTOMATIC_EMAIL") {
        return {
          ...el,
          sequenceStepMeta: {
            ...el.sequenceStepMeta,
            emailTemplate: `Welcome To ${domainConfig.brandName}`,
            subject: `Welcome To ${domainConfig.brandName}`
          }
        };
      }
      return el;
    });

    // @ts-ignore
    setSequenceFormDetail(prev => ({
      ...prev,
      tasks: updatedTasks
    }));

  }, [user.business.phone?.number]);

  return (
    <Loading loaded={status !== "pending"} loaderContainerClass="loaderContainerStyle" loaderWrapperClass="" >
      <div className={"mt-3"}>
        <Heading label="Engagement" variant="heading1" />
        <div className={Styles.SequenceDetailMainWrapper}>
          <Heading label="Sequence Name" variant="heading3" customClasses="f28" color="secondary" />
          <input type="text" name="sequenceName" className={Styles.FieldInput} value={SequenceFormDetails?.sequenceName} placeholder="Sequence Name..." onChange={(e) => {
            setSequenceFormDetail({ ...SequenceFormDetails, [e.target.name]: e.target.value })
            setError((prevState) => {
              const updatedErrors = { ...prevState };
              delete updatedErrors?.sequenceName;
              return updatedErrors;
            });
          }} />
          {errors?.sequenceName?.message ? <div className="justify-content-start c-red graphik-medium  f12">{errors?.sequenceName?.message}</div>
            : null}
          <div className={Styles.SequenceCardMainWrapper}>
            <div className="mt-3 mb-1">
              <Heading label="Sequence Tasks" variant="heading3" customClasses="f28" color="secondary" />
            </div>
            {SequenceFormDetails?.tasks?.length > 0 ? SequenceFormDetails?.tasks?.map((task, index) => {
              return (
                <React.Fragment key={index}>
                  <div className={Styles.TaskMain}>
                    <div className="d-flex w-100 gap-3 align-items-center">
                      <div className={Styles.expandIcon}> <GrMenu /> </div>
                      <div className={Styles.TaskNumbers}>
                        <p>{index + 1}</p>
                      </div>
                      <div className="flex-grow-1">
                        <SequenceTaskCard
                          key={index}
                          onEdit={() => handleSelectTask(task, index)}
                          GoalName={task?.performanceGoal?.title ? task?.performanceGoal?.title : "Goal Name"}
                          SequenceName={task?.SequenceStep?.name}
                          dueDate={task?.dueDate}
                          progress={task?.percentage ? task?.percentage : 0}
                          assignee={task?.assignee}
                          isError={task?.isError}
                        />
                      </div>
                      {permission["sequencesAdmin"] ?
                        <div className={Styles.removeBtn}>
                          <span onClick={() => handleRemoveSequenceStep(index)}> <RxCross2 /> </span>
                        </div> : null}
                    </div>
                    {task?.SequenceStep?.value === "AUTOMATIC_EMAIL" ? (
                      <>
                        <p className="text-right c-gray f14 graphik-reg">
                          <strong>Robi</strong> will send an email to each contact on <strong> {moment(task?.taskdueDate).format("DD/MM/YYYY")}</strong> at <strong>{moment(task?.taskdueDate).format("hh:mm A")} ({new Intl.DateTimeFormat().resolvedOptions().timeZone}). </strong>
                          <span onClick={() => toggleEditor(index)} className="c-primary cursor-pointer graphik-medium" >
                            {editorStates[index] ? "Cancel" : "Check Email Template"}
                          </span>
                        </p>
                        {editorStates[index] && <SequenceEmailTemplate index={index} handleEmailToTask={handleEmailToTask} EmailData={task?.sequenceStepMeta} />}
                      </>
                    ) : task?.SequenceStep?.value === "PHONE_CALL" ? (
                      <>
                        <p className="text-right c-gray f14 graphik-reg">
                          <strong>Robi</strong> will call each contact on <strong> {moment(task?.taskdueDate).format("DD/MM/YYYY")}</strong> at <strong>{moment(task?.taskdueDate).format("hh:mm A")} ({new Intl.DateTimeFormat().resolvedOptions().timeZone}). </strong>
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
                                <input type="text" value={metaData?.consultantName} className={Styles.RobiConsultantName} placeholder="Robi" name="consultantName" onChange={(e) => taskConsultantOnChange(e)} />
                                <input type="text" value={metaData?.consultantFirstMessage} className={Styles.RobiConsultantNumber} placeholder="First Message" name="consultantFirstMessage" onChange={(e) => taskConsultantOnChange(e)} />
                                <input type="text" value={metaData?.consultantVoicemailMessage} className={Styles.RobiConsultantNumber} placeholder="Voicemail Message" name="consultantVoicemailMessage" onChange={(e) => taskConsultantOnChange(e)} />
                                <input type="text" value={metaData?.consultantPhoneNumber?.number} disabled className={Styles.RobiConsultantNumber} placeholder="Phone Number" name="consultantPhoneNumber" onChange={(e) => taskConsultantOnChange(e)} />
                                <div className={Styles.RobiCallRadioButton}>
                                  {/* <div className="d-flex align-items-center gap-2">
                                    <input type="radio" id="Inbound" value="Inbound" name="callType" checked={metaData?.callType === "Inbound"} onChange={(e) => taskConsultantOnChange(e)} />
                                    <label htmlFor="Inbound" >Inbound</label>
                                  </div> */}
                                  <div className="d-flex align-items-center gap-2">
                                    <input type="radio" id="Outbound" value="Outbound" name="callType" checked={metaData?.callType === "Outbound"} onChange={(e) => taskConsultantOnChange(e)} />
                                    <label htmlFor="Outbound">Outbound</label>
                                  </div>
                                  {/* <div className="d-flex align-items-center gap-2">
                                    <input type="radio" id="WebBound" value="WebBound" name="callType" checked={metaData?.callType === "WebBound"} onChange={(e) => taskConsultantOnChange(e)} />
                                    <label htmlFor="WebBound">WebBound</label>
                                  </div> */}
                                </div>
                              </div>

                              <div className={`w-25 my-3`}>
                                <SelectOne
                                  value={metaData?.consultantVoice?.value ? metaData?.consultantVoice : null}
                                  options={voices || []}
                                  placeholder='Select a voice'
                                  customClasses="createTaskPlaceHolder  my-2"
                                  onChange={(e) => taskConsultantOnChange(e, "consultantVoice")}
                                />
                                <SelectOne
                                  value={metaData?.consultantLanguage?.value ? metaData?.consultantLanguage : null}
                                  onChange={(e) => taskConsultantOnChange(e, "consultantLanguage")}
                                  options={languageOptions}
                                  placeholder={"Language"}
                                  customClasses="createTaskPlaceHolder mb-2"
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
                            <div className="d-flex justify-content-end">
                              <Button variant="secondary" label={"Save"} onClick={() => HandleCallSettingSave(index)} />
                            </div>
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
          <Row className='dflexCenter my-4'>
            <Col md={7}>
              <Heading label="Contacts" variant="heading3" customClasses="mt-3 c-secondary f28" />
            </Col>
            <Col md={5}>
              <Search icon={true} variant="search1" placeholder="Search" onChange={(e) => setSearchText(e.target.value)} />
            </Col>
          </Row>
          <div className={`${Styles.TableMainWrapper} px-3 mt-4 w-100`}>
            <Table className={`${Styles.table}`}>
              <tbody>
                {filteredContacts && filteredContacts.length ? (filteredContacts.map((data) => (
                  <ContactTable Styles={Styles} data={data} handleRemovePeopleFromSequence={handleRemovePeopleFromSequence} />
                ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center p-4">
                      {searchText
                        ? `No contacts found matching "${searchText}"`
                        : "No Contact Found"
                      }
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
        {permission["sequencesAdmin"] ?
          <div className={Styles.activateBtn}>
            <Button variant="secondary" label={"Activate Sequence"} onClick={() => HandleCreateSequence()} isLoading={isCreating} />
          </div>
          : null}

        <EditSequenceCanvas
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
        />
        <CreateSequenceCanvas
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
        />
      </div>
    </Loading >
  );
};

export default CreateSequence;
