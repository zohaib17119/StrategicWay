import { useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Button from "src/components/common/Button";
import SelectOne from "src/components/common/Form/SelectOne";
import { FaChevronLeft } from "react-icons/fa6";
import { IoAdd, IoCallOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Styles from "./styles.module.scss";
import { useConfiguration } from "src/hooks/useConfiguration";
import { useCrm } from "src/hooks/form/useCrm";
import CrmKnowledgeUploadModal from "src/components/Modals/CrmKnowledgeUploadModal";
import { toast } from "react-toastify";
import { formatDateToUtcISOString } from "src/business/Campaign";
import TooltipCustom from "src/components/common/TooltipCustom";
import { getUserSpecificPromptForCrmCall } from "src/utils/crmUtils";
import { stopTestRobiForVapiCall, testRobiForVapiCall } from "src/utils/vapi";
import { useAuth } from "src/hooks/useAuth";
import { fetchAllConfigurationMeta } from "src/store/apps/global";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useSearchParams } from "react-router-dom";
import { CONTACTS_SOURCE } from "src/constants/crm";
import Voices from "src/components/Voices";
import CrmServices from "src/Services/crm.service";
import { domainConfig } from "src/hooks/useDomainConfig";

const CallCustomerRobiFinancial = ({ check, setCheck, onBack }) => {
  const { user: currentUser } = useAuth()
  const [searchParams] = useSearchParams();
  const externalId = searchParams.get("externalId");

  // Hooks
  const { meta } = useConfiguration("prompts");
  const dispatch = useDispatch<AppDispatch>();

  const {
    getCrmCallKnowledgeBaseById,
    getCrmCallListById,
    addCrmCall,
    getContactById,
    store: { crmCallKnowledgeBase, contact, status },
  } = useCrm(null);

  // State Management
  const [contactInfo, setContactInfo] = useState(null);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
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
  const [isVapiTestAssSpeaking, setIsVapiTestAssSpeaking] = useState(false);

  // Ref for handling outside clicks
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languageOptions = [{ _id: "1", label: "English", value: "english" }];

  // Fetch contact by externalId from URL params
  useEffect(() => {
    console.log("externalId ", externalId)
    if (externalId && !contactInfo) {
      getContactById(externalId);
    }
  }, [externalId]);

  // Update contactInfo when store contact is updated
  useEffect(() => {
    if (contact) {
      setContactInfo(contact);
    }
  }, [contact]);

  // Fetch initial data
  useEffect(() => {
    getCrmCallKnowledgeBaseById("abc");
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
      const unselectItem = selectedKnowledgeBaseLinks.filter((el) => el?._id !== selectedOption?._id);
      setSelectedKnowledgeBaseLinks(unselectItem);
    }
    setErrors((prev) => ({ ...prev, knowledgeBase: "" }));
  };

  const isFutureDate = (date: Date) => date.getTime() > Date.now();

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    if (!isFutureDate(selectedDate)) {
      setErrors((prev) => ({ ...prev, date: "Please select a future date and time." }));
      toast.error("Please select a future date and time.");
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

    if (selectedKnowledgeBaseLinks.length === 0) {
      setErrors((prev) => ({ ...prev, knowledgeBase: "Please select at least one knowledge base." }));
      toast.error("Please select at least one knowledge base for the call.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, knowledgeBase: "" }));

    if (!CalFirstMessage?.trim()) {
      setErrors((prev) => ({ ...prev, firstMessage: "First message is required." }));
      toast.error("First message is required.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, firstMessage: "" }));

    if (!selectedPrompt?.trim()) {
      setErrors((prev) => ({ ...prev, prompt: "System prompt is required." }));
      toast.error("Please provide system prompt.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, prompt: "" }));

    if (!CallVoicemailMessage?.trim()) {
      setErrors((prev) => ({ ...prev, voicemailMessage: "Voicemail message is required." }));
      toast.error("Please provide voicemail message.");
      setIsLoading(false);
      return;
    }
    setErrors((prev) => ({ ...prev, voicemailMessage: "" }));

    try {
      const body: any = {
        datetime: formatDateToUtcISOString(selectedDate),
        contactId: contactInfo?._id,
        name: contactInfo?.name || "",
        language: selectedLanguage,
        number: contactInfo?.phoneNumber || "",
        callType: "outbound",
        voiceType: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
        prompt: selectedPrompt,
        knowledgeBase: selectedKnowledgeBaseLinks.map((el) => el?.vapiUid) || [],
        firstMessage: CalFirstMessage,
        voicemailMessage: CallVoicemailMessage,
      };

      const createCallPayload = {
        assistantName: "Robi",
        firstMessage: CalFirstMessage,
        systemPrompt: selectedPrompt,
        voicemailMessage: CallVoicemailMessage,
        number: contactInfo?.phoneNumber || "",
        fileIds: selectedKnowledgeBaseLinks?.map((el) => el?.vapiUid) || [],
        voiceId: selectedVoice?.voice_id || selectedVoice?.name || "YZlG9XAOAiI3TlsMlhTj",
        language: selectedLanguage,
        scheduleTime: formatDateToUtcISOString(selectedDate),
      };

      try {
        const { data: createCallRes } = await CrmServices.createCall(createCallPayload);
        if (createCallRes?.data?.id) {
          body.callerId = createCallRes?.data?.id;
          const result = await addCrmCall(body);
          if (result.payload?.statusCode !== "10001") {
            setCheck((prev) => !prev);
            if (contactInfo?._id) {
              await getCrmCallListById(contactInfo._id);
            }
          } else {
            toast.error("Failed to add call.");
          }
        }
      } catch (crmError) {
        console.error("Failed to create CRM call:", crmError);
        toast.error("Failed to create CRM call record");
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
      await testRobiForVapiCall("1d47043a-2ab1-4246-8dab-d66c5d615920")
      setIsVapiTestAssSpeaking(true)
    }
  }

  useEffect(() => {
    if (!meta?.length) {
      dispatch(fetchAllConfigurationMeta('getConfig'))
    }
  }, [meta])

  return (
    <div>
      <div className="dflexCenter justify-content-between mb-4">
        <p className="cursor-pointer" onClick={onBack}>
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
              {/* TODO: Add voice selection once AI Server code is in master */}
              <Voices selectedVoice={selectedVoice} setSelectedVoice={setSelectedVoice} />
              <SelectOne
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.value)}
                options={languageOptions}
                placeholder={selectedLanguage || "Language"}
                customClasses="createTaskPlaceHolder mb-2"
              />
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
              {errors.knowledgeBase && <div className="text-danger small mt-1">{errors.knowledgeBase}</div>}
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
            <Col md={12} className="mt-3">
              <p className="graphik-reg f18 dflexCenter gap-1">
                <span>System Prompt</span>
                <TooltipCustom
                  content={"The system prompt can be used to configure the context, role, personality, instructions and so on for Robi."}
                  key="SystemPromptCrmCall"
                  placement="right"
                  contentColor="c-black"
                  customClass="f15 adjustThePaddingForCRMCall"
                  contentFont="graphik-reg"
                />
              </p>
              <textarea
                placeholder="Enter System Prompt..."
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
                  resize: "none",
                  outline: "none",
                }}
                className="mt-1 p-2 graphik-reg f16 inputFiledWithOnlyBorderBottm"
              />
              {errors.voicemailMessage && <div className="text-danger small mt-1">{errors.voicemailMessage}</div>}
            </Col>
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

export default CallCustomerRobiFinancial;
