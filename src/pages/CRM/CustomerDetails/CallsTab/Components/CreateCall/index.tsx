import { useEffect, useRef, useState } from "react";
import { Col, Dropdown, Row } from "react-bootstrap";
import Button from "src/components/common/Button";
import SelectOne from "src/components/common/Form/SelectOne";
import { FaChevronLeft } from "react-icons/fa6";
import { IoAdd, IoCallOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Styles from "./styles.module.scss";
import { useConfiguration } from "src/hooks/useConfiguration";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { useCrm } from "src/hooks/form/useCrm";
import CrmKnowledgeUploadModal from "src/components/Modals/CrmKnowledgeUploadModal";
import { toast } from "react-toastify";
import { formatDateToUtcISOString } from "src/business/Campaign";
import TooltipCustom from "src/components/common/TooltipCustom";
import { getUserSpecificFirstMessage, getUserSpecificPromptForCrmCall } from "src/utils/crmUtils";
import { getVapiAssitantDetails, stopTestRobiForVapiCall, testRobiForVapiCall } from "src/utils/vapi";
import Voices from "src/components/Voices";
import { useAuth } from "src/hooks/useAuth";
import { fetchAllConfigurationMeta } from "src/store/apps/global";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import CrmServices from 'src/Services/crm.service';
import { domainConfig } from "src/hooks/useDomainConfig";


const createCallsRobi = ({ check, setCheck, contactInfo }) => {
  const { user: currentUser } = useAuth()
  // Hooks
  const { meta } = useConfiguration("prompts");
  const dispatch = useDispatch<AppDispatch>();

  const { addCrmVoicemail } = useRobiChatBot();
  const {
    getCrmCallKnowledgeBaseById,
    getCrmCallListById,
    getCrmLists,
    addCrmCall,
    getContacts,
    store: { crmCallKnowledgeBase, crmLists, contacts },
  } = useCrm(null);

  // State Management
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedMeta, setSelectedMeta] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [CalFirstMessage, setCalFirstMessage] = useState("");
  const [CallVoicemailMessage, setCallVoicemailMessage] = useState("");
  const [selectedKnowledgeBaseLinks, setSelectedKnowledgeBaseLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [errors, setErrors] = useState<{
    date: string;
    voice: string;
    meta: string;
    knowledgeBase: string;
    firstMessage: string;
    prompt: string;
    voicemailMessage: string;
  }>({ date: "", voice: "", meta: "", knowledgeBase: "", firstMessage: "", prompt: "", voicemailMessage: "" });
  const [showUploadFileModal, setShowUploadFileModal] = useState(false);
  const [showStepDropdown, setShowStepDropdown] = useState(false);
  const [selectedCallOpt, setSelectedCallOpt] = useState<"Live Call" | "Voicemail">("Live Call");
  const [selectedList, setSelectedList] = useState(null);
  const [assistantDetails, setAssistantDetails] = useState(null);
  const [isVapiTestAssSpeaking, setIsVapiTestAssSpeaking] = useState(false);


  // Ref for handling outside clicks
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languageOptions = [{ _id: "1", label: "English", value: "english" }];

  // Fetch initial data
  useEffect(() => {
    getCrmCallKnowledgeBaseById("abc");
    getContacts({ page: 1, limit: 40, query: "" });
    getVapiAssistantDetails();
  }, []);

  useEffect(() => {
    if (!crmLists.length) {
      getCrmLists();
    }
  }, []);


  // Handle outside clicks to close dropdown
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

  // Update prompt and first message from assistant details
  useEffect(() => {
    if (assistantDetails) {
      const firstMsg = getUserSpecificFirstMessage(assistantDetails?.firstMessage, contactInfo?.name)
      setCalFirstMessage(firstMsg)
    }
  }, [assistantDetails]);

  const handleMetaChange = (selectedOption: any) => {
    const selectedMetaOption = meta?.find((item) => item.type === selectedOption?.value);
    setSelectedMeta(selectedOption?.value || "");
    setErrors((prev) => ({ ...prev, meta: "" }));

    const userSpecificPrompt = getUserSpecificPromptForCrmCall(selectedMetaOption?.prompt, contactInfo?.name || "Sir/Madam", currentUser?.firstName || "Sam", currentUser?.business?.name || domainConfig.brandName)
    setSelectedPrompt(userSpecificPrompt || "");
  };

  const handleKnowledgeBaseSelect = (selectedOption: any) => {
    const isSelected = selectedKnowledgeBaseLinks.find((el) => el?._id === selectedOption?._id);
    if (!isSelected) {
      setSelectedKnowledgeBaseLinks([...selectedKnowledgeBaseLinks, { ...selectedOption, checked: true }]);
    } else {
      const unselectItem = selectedKnowledgeBaseLinks.filter((el) => el?._id !== selectedOption._id);
      setSelectedKnowledgeBaseLinks(unselectItem);
    }
    setErrors((prev) => ({ ...prev, knowledgeBase: "" }));
  };


  const getVapiAssistantDetails = async () => {
    const response = await getVapiAssitantDetails(currentUser?.business?.assistantId)
    if (response) {
      setAssistantDetails(response)
    }
  }

  const isFutureDate = (date: Date) => date.getTime() > Date.now();

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    if (!isFutureDate(selectedDate)) {
      setErrors((prev) => ({ ...prev, date: "Please select a future date and time." }));
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, date: "" }));

    if (!selectedMeta?.trim()) {
      setErrors((prev) => ({ ...prev, meta: "Please select a prompt." }));
      toast.error("Please select a prompt.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, meta: "" }));

    if (!selectedVoice?.voice_id && !selectedVoice?.name) {
      setErrors((prev) => ({ ...prev, voice: "Please select a voice." }));
      toast.error("Please select a voice.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, voice: "" }));

    if (selectedCallOpt === "Live Call" && selectedKnowledgeBaseLinks.length === 0) {
      setErrors((prev) => ({ ...prev, knowledgeBase: "Please select at least one knowledge base." }));
      toast.error("Please select at least one knowledge base for the call.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, knowledgeBase: "" }));

    const showFirstMessage = selectedCallOpt !== "Voicemail";
    if (showFirstMessage && !CalFirstMessage?.trim()) {
      setErrors((prev) => ({ ...prev, firstMessage: "First message is required." }));
      toast.error("First message is required.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, firstMessage: "" }));

    if (!selectedPrompt?.trim()) {
      setErrors((prev) => ({ ...prev, prompt: "System prompt / message is required." }));
      toast.error("Please provide system prompt or message.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, prompt: "" }));

    const showVoicemailMessage = selectedCallOpt === "Live Call";
    if (showVoicemailMessage && !CallVoicemailMessage?.trim()) {
      setErrors((prev) => ({ ...prev, voicemailMessage: "Voicemail message is required." }));
      toast.error("Please provide voicemail message.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, voicemailMessage: "" }));

    try {
      if (selectedCallOpt === "Voicemail") {
        if (!selectedList?._id) {
          toast.error("Please Selected a list.");
          return
        }
        const leadsNums = selectedList?.contacts?.map((el) => el.phoneNumber) || [];
        if (!leadsNums.length) {
          toast.error("No contacts found in selected list.");
          setIsLoading(false);
          return;
        }
        const bodyData = {
          datetime: formatDateToUtcISOString(selectedDate),
          language: selectedLanguage,
          callType: "outbound",
          voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
          prompt: selectedPrompt,
          // knowledgeBase: selectedKnowledgeBaseLinks.map((el) => el?.queryTool?.vapiQueryToolId) || [],
          knowledgeBase: selectedKnowledgeBaseLinks.map((el) => el?.vapiUid) || [],
          leadNumbers: leadsNums,
        };
        const { payload } = await addCrmVoicemail(bodyData);
        if (payload?.statusCode === "10000") {
          setCheck(false);
        }
      } else {
        const body: any = {
          datetime: formatDateToUtcISOString(selectedDate),
          contactId: contactInfo?._id,
          name: contactInfo?.name || "",
          language: selectedLanguage,
          number: contactInfo?.phoneNumber || "",
          callType: "outbound",
          voiceType: selectedVoice?.voice_id || selectedVoice?.name,
          prompt: selectedPrompt,
          // knowledgeBase: selectedKnowledgeBaseLinks.map((el) => el?.queryTool?.vapiQueryToolId) || [],
          knowledgeBase: selectedKnowledgeBaseLinks.map((el) => el?.vapiUid) || [],
          firstMessage: CalFirstMessage,
          voicemailMessage: CallVoicemailMessage,
        };

        const createCallPayload = {
          assistantName: "Robi",
          firstMessage: CalFirstMessage,
          systemPrompt: selectedPrompt,
          voicemailMessage: CallVoicemailMessage,
          number: contactInfo.phoneNumber,
          // fileIds: selectedKnowledgeBaseLinks?.map((el) => el?.queryTool?.vapiQueryToolId) || [],
          fileIds: selectedKnowledgeBaseLinks?.map((el) => el?.vapiUid) || [],
          voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
          language: selectedLanguage,
          scheduleTime: formatDateToUtcISOString(selectedDate),
        };
        try {
          const { data: createCallRes } = await CrmServices.createCall(createCallPayload);
          if (createCallRes?.data?.id) {
            body.callerId = createCallRes?.data?.id
            const result = await addCrmCall(body);
            if (result.payload?.statusCode !== "10001") {
              setCheck((prev) => !prev);
              await getCrmCallListById(contactInfo?._id);
            } else {
              toast.error("Failed to add call.");
            }
          }
        } catch (crmError) {
          console.error("Failed to create CRM call:", crmError);
          toast.error("Failed to create CRM call record");
        }
        

      }
    } catch (error) {
      console.error("Error in onSubmit:", error);
      toast.error("An error occurred while saving.");
    } finally {
      setIsLoading(false);
    }
  };

  // Compute display value for Knowledge Base input
  const knowledgeBaseInputValue = selectedKnowledgeBaseLinks.length > 0
    ? selectedKnowledgeBaseLinks.map((el) => el.fileName).join(", ")
    : "";



  const testRobi = async () => {
    if (isVapiTestAssSpeaking) {
      stopTestRobiForVapiCall()
      setIsVapiTestAssSpeaking(false)
    } else {
      await testRobiForVapiCall(currentUser?.business?.assistantId || "1d47043a-2ab1-4246-8dab-d66c5d615920")
      setIsVapiTestAssSpeaking(true)
    }
  }

  useEffect(() => {
    if (!meta?.length) {
      dispatch(fetchAllConfigurationMeta('getConfig'))
    }
  }, [])


  return (
    <div>
      <div className="dflexCenter justify-content-between mb-4">
        <p className="cursor-pointer" onClick={() => setCheck(!check)}>
          <FaChevronLeft />
        </p>
        <div className={`d-flex justify-content-end ${Styles.createCallBtn}`}>
          <Button label="Test Robi" variant="filled" icon={<IoCallOutline />} onClick={testRobi} />
        </div>
      </div>
      <form onSubmit={onSubmit}>
        <div>
          <Row className="align-items-center">
            <Col md={7}>
              <p className="f24 graphik-reg border-Bottom-for-Tag">
                {contactInfo?.name || "Not Available"}
              </p>
              <p className="f20 graphik-reg border-Bottom-for-Tag my-3">
                {contactInfo?.phoneNumber || "Not Available"}
              </p>
            </Col>
            <Col md={5}>
              <Voices selectedVoice={selectedVoice} setSelectedVoice={setSelectedVoice} />
              <SelectOne
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.value)}
                options={languageOptions}
                placeholder={selectedLanguage || "Language"}
                customClasses="createTaskPlaceHolder mb-2"
              />
              <Row className="align-items-center my-3">
                <Col md={12}>
                  <div className={Styles.radioGroup}>
                    {["Live Call", "Voicemail"].map((type: "Live Call" | "Voicemail") => (
                      <label key={type} className={Styles.radioLabel}>
                        <input
                          type="radio"
                          name="callMode"
                          value={type}
                          checked={selectedCallOpt === type}
                          onChange={() => setSelectedCallOpt(type)}
                        />
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </Col>
              </Row>
              {selectedCallOpt === "Voicemail" && (
                <Row className="my-2">
                  <Col md={8}>
                    <SelectOne
                      value={selectedList}
                      onChange={(e) => setSelectedList(e)}
                      options={crmLists}
                      placeholder={"Contact leads from list"}
                    />
                  </Col>
                  <Col md={4}>
                    <Dropdown className={Styles.addListDropdownMain}>
                      <Dropdown.Toggle className={Styles.addListDropdownBtn}>
                        <IoAdd className="f20 c-white" />
                      </Dropdown.Toggle>
                      <Dropdown.Menu className={Styles.addListDropdownMenu}>
                        <p className="px-2 py-1 cursor-pointer onhover-c-primary">Upload List</p>
                        <p className="px-2 py-1 cursor-pointer onhover-c-primary">Create New List</p>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Col>
                </Row>
              )}
              {selectedCallOpt === "Live Call" && (
                <Row className="my-2">
                  <Col md={12}>
                    <SelectOne
                      value={contactInfo}
                      // @ts-ignore contacts a
                      options={contacts}
                      onChange={() => console.log("e")}
                      variant="round"
                      noOptionMessage="No options available"
                      placeholder="Select Contact"
                      disabled={true}
                    />
                  </Col>
                </Row>
              )}
            </Col>
          </Row>
        </div>
        <div className={Styles.OverviewFieldRow}>
          <Row className="align-items-center">
            <Col md={7}></Col>
            <Col md={5}>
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
              {errors.meta && <div className="text-danger small mt-1">{errors.meta}</div>}
            </Col>
          </Row>
          <Row className="align-items-center">
            <Col md={7} className="mb-3">
              <p className="f20 graphik-reg border-Bottom-for-Tag">
                <DatePicker
                  selected={selectedDate}
                  onChange={(date: Date | null) => {
                    const d = date || new Date();
                    setSelectedDate(d);
                    setErrors((prev) => ({ ...prev, date: isFutureDate(d) ? "" : "Please select a future date and time." }));
                  }}
                  minDate={new Date()}
                  showTimeSelect
                  timeFormat="HH:mm"
                  timeIntervals={15}
                  dateFormat="MMMM d, yyyy h:mm aa"
                  className={`${Styles.crmCallDatePicker} form-control`}
                />
                {errors.date && <div className="text-danger small mt-1">{errors.date}</div>}
              </p>
            </Col>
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
              {selectedCallOpt === "Live Call" && errors.knowledgeBase && (
                <div className="text-danger small mt-1">{errors.knowledgeBase}</div>
              )}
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
            {selectedCallOpt !== "Voicemail" && (
              <Col md={12} className="mt-3">
                <p className="graphik-reg f18 dflexCenter gap-1">
                  <span>First Message</span>
                  <TooltipCustom
                    content={"The first message that Robi will say."}
                    key="FirstMessageCrmCall"
                    placement="right"
                    contentColor="c-black"
                    customClass="f15 adjustThePaddingForCRMCall"
                    contentFont="graphik-reg"
                  />
                </p>
                <input
                  type="text"
                  placeholder="Enter First Message..."
                  className="w-100 p-2 graphik-reg mt-1 inputFiledWithOnlyBorderBottm"
                  value={CalFirstMessage}
                  onChange={(e) => {
                    setCalFirstMessage(e.target.value);
                    setErrors((prev) => ({ ...prev, firstMessage: "" }));
                  }}
                />
                {errors.firstMessage && <div className="text-danger small mt-1">{errors.firstMessage}</div>}
              </Col>
            )}
            <Col md={12} className="mt-3">
              <p className="graphik-reg f18 dflexCenter gap-1">
                <span>{selectedCallOpt === "Live Call" ? "System Prompt" : "Message"}</span>
                {selectedCallOpt === "Live Call" && (
                  <TooltipCustom
                    content={"The system prompt can be used to configure the context, role, personality, instructions and so on for Robi."}
                    key="SystemPromptCrmCall"
                    placement="right"
                    contentColor="c-black"
                    customClass="f15 adjustThePaddingForCRMCall"
                    contentFont="graphik-reg"
                  />
                )}
              </p>
              <textarea
                placeholder={`Enter ${selectedCallOpt === "Live Call" ? "System Prompt" : "Message"}...`}
                value={selectedPrompt}
                onChange={(e) => {
                  setSelectedPrompt(e.target.value);
                  setErrors((prev) => ({ ...prev, prompt: "" }));
                }}
                style={{
                  width: "100%",
                  minHeight: "100px",
                  outline: "none",
                }}
                className="mt-3 p-2 graphik-reg f16 inputFiledWithOnlyBorderBottm"
              />
              {errors.prompt && <div className="text-danger small mt-1">{errors.prompt}</div>}
            </Col>
            {selectedCallOpt === "Live Call" ?
                <Col md={12} className="mt-3">
                  <p className="graphik-reg f18 dflexCenter gap-1">
                    <span>Voicemail Message</span>
                    <TooltipCustom
                      content={"If the user doesn't pick up the call, a voicemail will be sent."}
                      key="VoicemailMessageCrmCall"
                      placement="right"
                      contentColor="c-black"
                      customClass="f15 adjustThePaddingForCRMCall"
                      contentFont="graphik-reg"
                    />
                  </p>
                  <textarea
                    placeholder="Enter Voicemail Message..."
                    value={CallVoicemailMessage}
                    onChange={(e) => {
                      setCallVoicemailMessage(e.target.value);
                      setErrors((prev) => ({ ...prev, voicemailMessage: "" }));
                    }}
                    style={{
                      width: "100%",
                      minHeight: "100px",
                      resize: "none", // Optional: disables manual resizing
                      outline: "none",
                    }}
                    className="mt-1 p-2 graphik-reg f16 inputFiledWithOnlyBorderBottm"
                  />
                  {errors.voicemailMessage && <div className="text-danger small mt-1">{errors.voicemailMessage}</div>}
                </Col>
                :
                ''
            }
          </Row>
        </div>
        <div className={Styles.OverviewFieldRow}>
          <Row className="align-items-center">
            <Col md={12} className="d-flex align-items-center justify-content-end">
              <Button label="Save" type="submit" isLoading={isLoading} disable={isLoading} />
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
