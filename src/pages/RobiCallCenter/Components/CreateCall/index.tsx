import { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Col, Dropdown, Row } from "react-bootstrap";
import Button from "src/components/common/Button";
import SelectOne from "src/components/common/Form/SelectOne";
import CrmKnowledgeUploadModal from "src/components/Modals/CrmKnowledgeUploadModal";
import { useConfiguration } from "src/hooks/useConfiguration";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { useCrm } from "src/hooks/form/useCrm";
import { IoAdd, IoCallOutline, IoClose } from "react-icons/io5";
import { FaSpinner } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";
import Styles from "./styles.module.scss";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { getVapiAssitantDetails, stopTestRobiForVapiCall, testRobiForVapiCall, updateVapiAssitantDetails } from "src/utils/vapi";
import { formatDateToUtcISOString } from "src/business/Campaign";
import TooltipCustom from "src/components/common/TooltipCustom";
import { toast } from "react-toastify";
import { fetchAllConfigurationMeta } from "src/store/apps/global";
import { getUserSpecificFirstMessage, getUserSpecificPromptForCrmCall } from "src/utils/crmUtils";
import { fetchAllCareerSiteAction } from "src/store/apps/careerSite";
import { useCareerSite } from "src/hooks/form/useCareerSite";
import Voices from "src/components/Voices";
import { useAuth } from "src/hooks/useAuth";
import { FaChevronLeft } from "react-icons/fa6";
import { LANGUAGE_OPTIONS } from "src/constants/languages";
import CrmServices from "src/Services/crm.service";
import { domainConfig } from "src/hooks/useDomainConfig";

const createCallsRobi = ({ check, setCheck }) => {
  const { user: currentUser } = useAuth()

  // Hooks
  const { meta } = useConfiguration("prompts");
  const dispatch = useDispatch<AppDispatch>();

  const { addCrmVoicemail } = useRobiChatBot();
  const {
    getCrmCallKnowledgeBaseById,
    getCrmCallListById,
    addCrmCall,
    getCrmLists,
    getContacts,
    updateSiteWebboundSetting,
    store: { crmCallKnowledgeBase, crmLists, contacts },
  } = useCrm(null);

  const { store: { careerSites } } = useCareerSite(null)


  // State Management
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [selectedMeta, setSelectedMeta] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [userSpecPrompt, setUserSpecPrompt] = useState("");

  const [CalFirstMessage, setCalFirstMessage] = useState("");
  const [CallVoicemailMessage, setCallVoicemailMessage] = useState("Hi, this is Robi calling. I'm sorry I missed you. Please give me a call back at your earliest convenience. Thank you!");

  const [selectedKnowledgeBaseLinks, setSelectedKnowledgeBaseLinks] = useState([]);
  const [selectedCallMode, setSelectedCallMode] = useState<"outbound" | "inbound" | "webbound">("outbound");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showUploadFileModal, setShowUploadFileModal] = useState(false);
  const [showStepDropdown, setShowStepDropdown] = useState(false);
  const [dropdownLabel, setDropdownLabel] = useState("Choose Recipient List");
  const [selectedCallOpt, setSelectedCallOpt] = useState<"Live Call" | "Voicemail">("Live Call");
  const [selectedCallType, setSelectedCallType] = useState<"Single Call" | "List Call">("Single Call");

  const [SelectedList, setSelectedList] = useState(null);
  const [SelectedContact, setSelectedContact] = useState(null);
  const [assistantDetails, setAssistantDetails] = useState(null);
  const [SelectedSite, setSelectedSite] = useState(null);
  const [isVapiTestAssSpeaking, setIsVapiTestAssSpeaking] = useState<boolean>(false);
  const [publishedSites, setPublishedSites] = useState([]);



  // Refs
  const dropdownRef = useRef(null);


  useEffect(() => {
    getContacts({ page: 1, limit: 40, query: `` })
  }, [])



  const knowledgeBaseInputValue = selectedKnowledgeBaseLinks?.length > 0
    ? selectedKnowledgeBaseLinks?.map((el) => el?.knowledgeBase?.name).join(", ")
    : "";

  const handleMetaChange = (selectedOption) => {
    const selectedMetaOption = meta.find((item) => item.type === selectedOption?.value);
    setSelectedMeta(selectedOption.value);
    setSelectedPrompt(selectedMetaOption?.prompt || "");

    const userSpecificPrompt = getUserSpecificPromptForCrmCall(selectedMetaOption?.prompt, SelectedContact?.name || "Sir/Madam", currentUser?.firstName || "Sam", currentUser?.business?.name || domainConfig.brandName)
    setUserSpecPrompt(userSpecificPrompt || "");
  };

  const handleRadioChange = (event) => {
    const callType = event.target.value;
    setSelectedCallMode(callType);
    const labelMapping = {
      inbound: "Add leads to list",
      outbound: "Contact leads from list",
      webbound: "Choose site",
    };
    setDropdownLabel(labelMapping[callType] || "Choose Recipient List");
  };

  const handleKnowledgeBaseSelect = (selectedOption: any) => {
    const isSelected = selectedKnowledgeBaseLinks.find((el) => el?._id === selectedOption?._id);
    if (!isSelected) {
      setSelectedKnowledgeBaseLinks([...selectedKnowledgeBaseLinks, { ...selectedOption, checked: true }]);
    } else {
      const unselectItem = selectedKnowledgeBaseLinks.filter((el) => el?._id !== selectedOption._id);
      setSelectedKnowledgeBaseLinks(unselectItem);
    }
  };


  const getVapiAssitantDetailsCrmCallcenter = async () => {
    const response = await getVapiAssitantDetails(currentUser?.business?.assistantId)
    if (response) {
      setAssistantDetails(response)
    }
  }


  const onSubmit = async (event) => {
    event.preventDefault();

    // Update Vapi Assistant Data
    if (selectedCallMode === "inbound") {
      setIsLoading(true);
      const payload = {
        firstMessage: CalFirstMessage,
        systemPrompt: selectedPrompt,
        voicemailMessage: "voicemailMessage",
        voice: {
          provider: selectedVoice?.provider || "11labs",
          id: selectedVoice?.voice_id || "YZlG9XAOAiI3TlsMlhTj",
        },
        language: selectedLanguage,
        phoneNumber: currentUser?.business?.phone?.number
      }

      const updateAssRes = await updateVapiAssitantDetails(currentUser?.business?.assistantId, payload)
      if (updateAssRes) {
        setCheck(false);
      }
      setIsLoading(false);
      return
    }
    if (selectedCallMode === "webbound") {
      setIsLoading(true);
      let assVoice = assistantDetails?.voice
      if (selectedVoice?.id) {
        assVoice = {
          model: selectedVoice?.voice_engine,
          provider: "playht",
          voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
        }
      }
      const metaData = {
        assistantId: currentUser?.business?.assistantId,
        firstMessage: CalFirstMessage,
        systemPrompt: selectedPrompt,
        voice: assVoice,
        siteId: SelectedSite?._id,
        knowledgebase: ""
      }
      await updateSiteWebboundSetting(metaData)
      setIsLoading(false);
      return
    }
    if (selectedCallMode === "outbound" && selectedCallOpt === "Voicemail") {
      if (!SelectedList?._id) {
        toast.error("Please Selected a list.");
        return
      }
      if (!selectedPrompt) {
        toast.error("Please provide voicemail message.");
      }
      setIsLoading(true);
      const leadsNums = SelectedList?.contacts?.map((el) => el.phoneNumber)
      if (!leadsNums.length) return toast.error("No contacts found in selected list")
      const bodyData = {
        datetime: formatDateToUtcISOString(selectedDate),
        language: selectedLanguage || "en",
        callType: selectedCallMode || "outbound",
        voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
        prompt: selectedPrompt,
        knowledgeBase: selectedKnowledgeBaseLinks?.map((el) => el?.vapiUid) || [],
        leadNumbers: leadsNums
      };
      addCrmVoicemail(bodyData).then(({ payload }) => {
        if (payload?.statusCode === '10000') {
          setIsLoading(false);
          setCheck(false);
        }
      })

    }
    else {
      setIsLoading(true);
      try {
        const contactsList = SelectedList?.contacts?.length ? SelectedList?.contacts?.map((el) => ({
          name: el.name,
          contactId: el._id,
          number: el.phoneNumber
        })) : []
        if (contactsList.length < 1 && !SelectedContact?._id) return toast.error("Select Contact")
        let body: any = {
          datetime: formatDateToUtcISOString(selectedDate),
          language: selectedLanguage,
          callType: selectedCallMode,
          voiceType: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
          prompt: selectedPrompt,
          knowledgeBase: selectedKnowledgeBaseLinks?.map((el) => el?.vapiUid) || [],
          firstMessage: CalFirstMessage,
          voicemailMessage: CallVoicemailMessage,
        };
        if (selectedCallType === "Single Call") {
          body = {
            ...body,
            contactId: SelectedContact?._id,
            name: SelectedContact?.name || '',
            number: SelectedContact?.phoneNumber || ''
          }
        }
        if (selectedCallType === "List Call") {
          body = {
            ...body,
            contacts: contactsList
          }
        }
        // Add createCall service
        if (selectedCallType === "Single Call" && SelectedContact?.phoneNumber) {
          const createCallPayload = {
            assistantName: "Robi",
            firstMessage: CalFirstMessage,
            systemPrompt: selectedPrompt,
            voicemailMessage: CallVoicemailMessage,
            number: SelectedContact.phoneNumber,
            fileIds: selectedKnowledgeBaseLinks?.map((el) => el?.vapiUid) || [],
            voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
            language: selectedLanguage,
            scheduleTime: formatDateToUtcISOString(selectedDate),
          };
          try {
            const { data: createCallRes } = await CrmServices.createCall(createCallPayload);
            if (createCallRes?.data?.id) {
              body.callerId = createCallRes?.data?.id
            }
          } catch (crmError) {
            console.error("Failed to create CRM call:", crmError);
            toast.error("Failed to create CRM call record");
          }
        }

        const result = await addCrmCall(body)
        if (result.payload.statusCode !== "10001") {
          setCheck(!check);
          getCrmCallListById(SelectedContact?._id);
        }
      } catch (error) {
        console.error("Error: ", error);
      } finally {
        setIsLoading(false);
      }
    }

  };


  useEffect(() => {
    if (!crmLists.length) {
      getCrmLists()
    }
  }, [])

  useEffect(() => {
    getCrmCallKnowledgeBaseById('abc');
    getVapiAssitantDetailsCrmCallcenter()
    if (!meta?.length) {
      dispatch(fetchAllConfigurationMeta('getConfig'))
    }
  }, []);

  // Handle outside clicks to close Knowledge Base dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowStepDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  useEffect(() => {
    if (selectedCallMode === "inbound" && assistantDetails) {
      setSelectedPrompt(assistantDetails?.model?.messages[0]?.content)
      setCalFirstMessage(assistantDetails?.firstMessage)
    }
    if (selectedCallMode === "webbound" && assistantDetails) {
      dispatch(fetchAllCareerSiteAction())
      setSelectedPrompt(assistantDetails?.model?.messages[0]?.content)
      setCalFirstMessage(assistantDetails?.firstMessage)
    }
    if (selectedCallMode === "outbound" && selectedCallType === "Single Call" && assistantDetails && !SelectedContact?.name) {
      setCalFirstMessage(assistantDetails?.firstMessage)
    }
    if (selectedCallMode === "outbound" && selectedCallType === "List Call" && assistantDetails) {
      setCalFirstMessage(assistantDetails?.firstMessage)
    }
    if (selectedCallMode === "outbound" && selectedCallType === "Single Call" && assistantDetails && SelectedContact) {
      const firstMsg = getUserSpecificFirstMessage(assistantDetails?.firstMessage, SelectedContact?.name)
      setCalFirstMessage(firstMsg)
    }
    
  }, [selectedCallMode, selectedCallType, SelectedContact, assistantDetails])



  const testRobi = async () => {
    if (isVapiTestAssSpeaking) {
      stopTestRobiForVapiCall()
      setIsVapiTestAssSpeaking(false)
    } else {
      const testOverrides = {
        systemPrompt: selectedPrompt,
        firstMessage: CalFirstMessage,
        voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj"
      }
      await testRobiForVapiCall(currentUser?.business?.assistantId || "1d47043a-2ab1-4246-8dab-d66c5d615920", testOverrides)
      setIsVapiTestAssSpeaking(true)
    }
  }



  useEffect(() => {
    if (careerSites?.length) {
      const publishedCareerSites = careerSites?.filter((site) => site?.publish_status === "PUBLISHED")
      if (publishedCareerSites?.length) {
        setPublishedSites(publishedCareerSites)
      }
    }
  }, [careerSites])



  return (
    <div className={Styles.createCallMainSection}>
      <div className="dflexCenter justify-content-between mb-4">
        <p className="cursor-pointer" onClick={() => setCheck(!check)}>
          <FaChevronLeft />
        </p>
        <div className={`d-flex justify-content-end ${Styles.createCallBtn}`}>
          <div className={isVapiTestAssSpeaking ? Styles.cancelCall : ""}>
            <Button
              label={isVapiTestAssSpeaking ? "Cancel Call" : "Test Robi"}
              customClasses={isVapiTestAssSpeaking ? "bg-danger border-0" : ""}
              variant="filled"
              icon={isVapiTestAssSpeaking ? <IoClose /> : <IoCallOutline />}
              onClick={testRobi}
            />
            {isVapiTestAssSpeaking && (
              <span className="loader_spinner">
                <FaSpinner />
              </span>
            )}
          </div>
        </div>
      </div>
      <form onSubmit={onSubmit}>
        <div>
          <Row className="align-items-center">
            <Col md={7}>
              <input
                type="text"
                className={`f20 graphik-reg my-1 ${Styles.NamePhNoInputField}`}
                placeholder="Enter Name"
                value={
                  selectedCallMode === "outbound" ?
                    (
                      (selectedCallOpt === "Live Call" && selectedCallType === "List Call") || selectedCallOpt === "Voicemail" ?
                        SelectedList?.contacts?.map((con) => con?.name)
                        :
                        SelectedContact?.name || ''
                    )
                    :
                    'Robi'
                }
                style={{ border: 'none' }}
                disabled
              />
              <input
                type="text"
                className={`f20 graphik-reg my-3 ${Styles.NamePhNoInputField}`}
                placeholder="Enter Phone Number"
                value={
                  selectedCallMode === "outbound" ?
                    (
                      (selectedCallOpt === "Live Call" && selectedCallType === "List Call") || selectedCallOpt === "Voicemail" ?
                        SelectedList?.contacts?.map((con) => con?.phoneNumber)
                        :
                        SelectedContact?.phoneNumber || ''
                    )
                    :
                    currentUser?.business?.phone?.number || ''
                }
                disabled
              />
              <Row className="align-items-center">
                <Col md={12}>
                  <div className={Styles.radioGroup}>
                    {["inbound", "outbound", "webbound"].map((type) => (
                      <label key={type} className={Styles.radioLabel}>
                        <input
                          type="radio"
                          name="callMode"
                          value={type}
                          checked={selectedCallMode === type}
                          onChange={handleRadioChange}
                        />
                        <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                      </label>
                    ))}
                  </div>
                </Col>
              </Row>
            </Col>
            <Col md={5}>
              <Voices selectedVoice={selectedVoice} setSelectedVoice={setSelectedVoice} assitantVoiceId={assistantDetails?.voice?.voiceId || ""} />
              <SelectOne
                value={LANGUAGE_OPTIONS.find(opt => opt.value === selectedLanguage)}
                onChange={(e) => setSelectedLanguage(e.value)}
                options={LANGUAGE_OPTIONS}
                placeholder={selectedLanguage ? LANGUAGE_OPTIONS.find(opt => opt.value === selectedLanguage)?.label : "Select Language"}
                customClasses="createTaskPlaceHolder mb-2"
              />

              {
                selectedCallMode === "outbound" ?
                  <>
                    <Row className="align-items-center my-2">
                      <Col md={12}>
                        <div className={Styles.radioGroup}>
                          {["Live Call", "Voicemail"].map((type: "Live Call" | "Voicemail") => (
                            <label key={type} className={Styles.radioLabel}>
                              <input
                                type="radio"
                                name="callOptions"
                                value={type}
                                checked={selectedCallOpt === type}
                                onChange={(e) => setSelectedCallOpt(type)}
                              />
                              <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                            </label>
                          ))}
                        </div>
                      </Col>
                      {
                        selectedCallOpt === "Live Call" ?
                          <Col md={12}>
                            <div className={Styles.radioGroup}>
                              {["Single Call", "List Call"].map((type: "Single Call" | "List Call") => (
                                <label key={type} className={Styles.radioLabel}>
                                  <input
                                    type="radio"
                                    name="callType"
                                    value={type}
                                    checked={selectedCallType === type}
                                    onChange={(e) => setSelectedCallType(type)}
                                  />
                                  <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                                </label>
                              ))}
                            </div>
                          </Col>
                          :
                          ''
                      }
                    </Row>
                    {
                      selectedCallMode === "outbound" && (selectedCallType === "List Call" || selectedCallOpt === "Voicemail") ?
                        <Row className="my-2">
                          <Col md={8}>
                            <SelectOne
                              value={SelectedList}
                              onChange={(e) => setSelectedList(e)}
                              options={crmLists}
                              placeholder={"Contact leads from list"}
                            />
                          </Col>
                          <Col md={4}>
                            <Dropdown
                              className={Styles.addListDropdownMain}
                            >
                              <Dropdown.Toggle className={`${Styles.addListDropdownBtn}`}>
                                <IoAdd className="f20 c-white" />
                              </Dropdown.Toggle>
                              <Dropdown.Menu className={Styles.addListDropdownMenu}>
                                <p className="px-2 py-1 cursor-pointer onhover-c-primary">Upload List</p>
                                <p className="px-2 py-1 cursor-pointer onhover-c-primary">Create New List</p>
                              </Dropdown.Menu>
                            </Dropdown>
                          </Col>
                        </Row>
                        :
                        ''
                    }
                    {
                      selectedCallOpt === "Live Call" && selectedCallType === "Single Call" ?
                        <Row>
                          <Col md={12} className="my-2">
                            <SelectOne
                              value={SelectedContact}
                              // @ts-ignore contacts a
                              options={contacts}
                              onChange={(e: any) => setSelectedContact(e)}
                              variant="round"
                              noOptionMessage='No options available'
                              placeholder="Select Contact"
                            />
                          </Col>
                        </Row>
                        : ''
                    }
                  </>
                  :
                  ''
              }

            </Col>
          </Row>
        </div>
        <div>

        </div>
        <div className={Styles.OverviewFieldRow}>
          {
            selectedCallMode === "webbound" ?
              <Row className="align-items-center">
                <Col md={7}>
                </Col>
                <Col md={5}>
                  <SelectOne
                    value={SelectedSite}
                    onChange={(e) => setSelectedSite(e)}
                    options={publishedSites?.map((item) => ({
                      label: `${item?.site_default_domain} ${item?.publish_status}`,
                      value: item?.site_name,
                      _id: item?.site_name,
                    })) || []}
                    placeholder={"Choose SIte"}
                    variant="round"
                    customClasses="mb-2 mt-3"
                  />
                </Col>
              </Row>
              :
              ''
          }
          <Row className="align-items-center">
            <Col md={7}>
            </Col>
            <Col md={5}>
              {/* Meta Type Dropdown */}
              <SelectOne
                value={selectedMeta}
                onChange={handleMetaChange}
                options={meta?.map((item) => ({
                  label: item.type,
                  value: item.type,
                })) || []}
                placeholder={selectedMeta || "Select Prompt"}
                variant="round"
                customClasses="mb-2 mt-3"
              />
            </Col>
          </Row>
          <Row className="align-items-center">
            {
              selectedCallMode !== "inbound" ?
                <Col md={7} className="mb-3">
                  <p className="f20 graphik-reg border-Bottom-for-Tag">
                    {/* {format(selectedDate, "MMMM d, yyyy h:mm aa")} */}
                    <DatePicker
                      selected={selectedDate}
                      onChange={(date: Date | null) => setSelectedDate(date || new Date())}
                      showTimeSelect
                      timeFormat="HH:mm"
                      timeIntervals={15}
                      dateFormat="MMMM d, yyyy h:mm aa"
                      className={`${Styles.crmCallDatePicker} form-control`}
                    />
                  </p>
                </Col>
                :
                <Col md={7} className="mb-3"></Col>
            }
            <Col md={4}>
              <div className="position-relative" ref={dropdownRef}>
                <div className={Styles.DropdownInput}>
                  <input
                    type="text"
                    className={Styles.FieldInput}
                    placeholder={knowledgeBaseInputValue ? "" : "Select Knowledge Base"}
                    value={knowledgeBaseInputValue}
                    readOnly
                    onClick={() => setShowStepDropdown(!showStepDropdown)}
                  />
                  <span className="c-gray">
                    <RiArrowDropDownLine size={30} />
                  </span>
                </div>
                {showStepDropdown && (
                  <div className={Styles.DropdownMainWrapper}>
                    {crmCallKnowledgeBase?.length > 0 ? (
                      crmCallKnowledgeBase.map((el, index) => (
                        <div key={index} className={Styles.DropdownMain}>
                          <label className="d-flex gap-3 align-items-center mb-1">
                            <input
                              id={el?._id}
                              type="checkbox"
                              className={Styles.InputCheckBox}
                              checked={selectedKnowledgeBaseLinks.some((link) => link._id === el._id)}
                              onChange={() => handleKnowledgeBaseSelect(el)}
                            />
                            <div className={Styles.StepName}>{el?.fileName}</div>
                          </label>
                        </div>
                      ))
                    ) : (
                      <div className={Styles.DropdownMain}>
                        <p>No knowledge base files available</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Col>
            <Col>
              <p className={Styles.addKnowledgeBaseBtn} onClick={() => setShowUploadFileModal(true)}>
                <IoAdd className="f20 c-white" />
              </p>
            </Col>
          </Row>
        </div>
        <div className={Styles.OverviewFieldRow}>
          <Row className="align-items-center">
            {
              selectedCallOpt !== "Voicemail" || selectedCallMode === "inbound" ?
                <Col md={12} className="mt-3">
                  <p className="graphik-reg f18 dflexCenter gap-1">
                    <span>First Message</span>
                    <TooltipCustom
                      content={"The first message that Robi will say."}
                      key='FirstMessageCrmCall'
                      placement='top-start'
                      contentColor={'c-black'}
                    />
                  </p>
                  <input
                    type="text"
                    placeholder="Enter First Message..."
                    className={"w-100 p-2 graphik-reg mt-1"}
                    value={CalFirstMessage}
                    onChange={(e) => setCalFirstMessage(e.target.value)}
                  />
                </Col>
                :
                ''
            }
            <Col md={12} className="mt-3">
              <p className="graphik-reg f18 dflexCenter gap-1">
                <span> {selectedCallOpt === "Live Call" || selectedCallMode === "inbound" ? "System Prompt" : "Message"}</span>
                {
                  selectedCallOpt === "Live Call" || selectedCallMode === "inbound" ?
                    <TooltipCustom
                      content={"The system prompt can be used to configure the context, role, personality, instructions and so on for Robi."}
                      key='SystemPromptCrmCall'
                      placement='top-start'
                      contentColor={'c-black'}
                    />
                    :
                    ''
                }
              </p>
              <textarea
                placeholder={`Enter ${selectedCallOpt === "Live Call" || selectedCallMode === "inbound" ? "System Prompt" : "Message"}...`}
                value={
                  selectedCallType === "Single Call" && selectedCallMode === "outbound"
                    ? userSpecPrompt
                    : selectedPrompt
                }
                onChange={(e) => setSelectedPrompt(e.target.value)}
                style={{
                  width: '100%',
                  outline: "none",
                  minHeight: '120px'
                }}
                className="mt-3 p-2 graphik-reg f16"
              />
            </Col>
            {
              selectedCallMode === "outbound" && selectedCallOpt === "Live Call" ?
                <Col md={12} className="mt-3">
                  <p className="graphik-reg f18 dflexCenter gap-1">
                    <span>Voicemail Message</span>
                    <TooltipCustom
                      content={"If the user doesn't pick up the call, a voicemail will be sent."}
                      key='SystemPromptCrmCall'
                      placement='top-start'
                      contentColor={'c-black'}
                    />
                  </p>
                  <textarea
                    placeholder="Enter Voicemail Message..."
                    value={CallVoicemailMessage}
                    onChange={(e) => setCallVoicemailMessage(e.target.value)}
                    style={{
                      width: '100%',
                      outline: "none",
                      minHeight: '100px'
                    }}
                    className="mt-1 p-2 graphik-reg f16"
                  />
                </Col>
                :
                ''
            }
          </Row>
        </div>

        <div className={Styles.OverviewFieldRow}>
          <Row className="align-items-center">
            <Col md={12} className="d-flex align-items-center justify-content-end">
              <Button label={"Save"} type="submit" isLoading={isLoading} disable={isLoading} />
            </Col>
          </Row>
        </div>
      </form>
      <CrmKnowledgeUploadModal
        show={showUploadFileModal}
        setShow={setShowUploadFileModal}
      />
    </div>
  );
};

export default createCallsRobi;