import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Col, Row } from "react-bootstrap";
import Button from "src/components/common/Button";
import SelectOne from "src/components/common/Form/SelectOne";
import QuillEditorComponent from "src/components/QuillEditorComponent";
import CrmKnowledgeUploadModal from "src/components/Modals/CrmKnowledgeUploadModal";
import { useConfiguration } from "src/hooks/useConfiguration";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import { useCrm } from "src/hooks/form/useCrm";
import { uploadToS3 } from "src/utils/s3";
import { IoAdd, IoCallOutline, IoMicOutline, IoVolumeHighOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import Styles from "./styles.module.scss";
import CloneVoiceModal from "src/components/Modals/CloneVoiceModal";
import { useSelector } from "react-redux";
import { RootState } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import CrmServices from "src/Services/crm.service";
import { toast } from "react-toastify";

const createCallsRobi = ({ check, setCheck, contactInfo }) => {
  const { user: currentUser } = useAuth()

  // Hooks
  const [params] = useSearchParams();
  const { meta } = useConfiguration("prompts");

  const { getCloneVoices, store: { cloneVoices } } = useRobiChatBot();
  const {
    getCrmCallKnowledgeBaseById,
    getCrmCallListById,
    addCrmCallKnowledgeBase,
    addCrmCall,
    store: { crmCallKnowledgeBase },
  } = useCrm(null);

  // State Management
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedMeta, setSelectedMeta] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [selectedKnowledgeBaseLinks, setSelectedKnowledgeBaseLinks] = useState([]);
  const [selectedCallType, setSelectedCallType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showUploadFileModal, setShowUploadFileModal] = useState(false);
  const [ShowStepDropdown, setShowStepDropdown] = useState(false);
  const [dropdownLabel, setDropdownLabel] = useState("Choose Recipient List");
  const [error, setError] = useState("");
  const [showKnowledgeBaseDropdown, setShowKnowledgeBaseDropdown] = useState(false);
  const [showDiv, setShowDiv] = useState(false);
  const [showCloneVoiceModal, setShowCloneVoiceModal] = useState(false);
  const [selectedCallOpt, setSelectedCallOpt] = useState<"Live Call" | "Voicemail">("Live Call");

  // Refs
  const dropdownRef = useRef(null);
  const knowledgeBaseDropdownRef = useRef(null);


  // Effects
  useEffect(() => {
    getCloneVoices({ type: "" });
  }, []);

  useEffect(() => {
    if (Array.isArray(cloneVoices)) {
      setVoices(
        cloneVoices.map((el) => ({
          label: (
            <div className="d-flex align-items-center py-2">
              <span style={{ marginRight: "8px" }} className="f16">{el?.name}</span>
              <IoVolumeHighOutline className="c-black f24" />
            </div>
          ),
          value: el?.name,
        }))
      );
      //@ts-ignore
    } else if (cloneVoices?.data) {
      setVoices([
        {
          _id: "clone_voice",
          label: (
            <div className="d-flex align-items-center">
              <span style={{ marginRight: "8px" }} className="c-primary f16">Clone a voice</span>
              <IoMicOutline className="c-primary f24" />
            </div>
          ),
          value: "clone_voice",
          isCloneOption: true,
        },
        //@ts-ignore
        ...(cloneVoices.data.playht_voices || []).map((el) => ({
          label: (
            <div className="d-flex align-items-center py-2">
              <span style={{ marginRight: "8px" }} className="f16">{el?.name}</span>
              <IoVolumeHighOutline className="c-black f24" />
            </div>
          ),
          value: el?.name,
        })),
      ]);
    }
  }, [cloneVoices]);


  useEffect(() => {
    getCrmCallKnowledgeBaseById('abc');
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handlers
  const handleClickOutside = (event) => {
    if (
      dropdownRef.current && !dropdownRef.current.contains(event.target) &&
      knowledgeBaseDropdownRef.current && !knowledgeBaseDropdownRef.current.contains(event.target)
    ) {
      setShowStepDropdown(false);
      setShowKnowledgeBaseDropdown(false);
    }
  };

  const toggleDropdown = () => setShowStepDropdown(!ShowStepDropdown);
  const toggleKnowledgeBaseDropdown = () => setShowKnowledgeBaseDropdown(!showKnowledgeBaseDropdown);
  const languageOptions = [{ _id: "1", label: "English", value: "english" }];

  const handleMetaChange = (selectedOption) => {
    const selectedMetaOption = meta.find((item) => item.type === selectedOption?.value);
    setSelectedMeta(selectedOption.value);
    setSelectedPrompt(selectedMetaOption?.prompt || "");
  };

  const handleRadioChange = (event) => {
    const callType = event.target.value;
    setSelectedCallType(callType);
    setShowDiv(true);
    const labelMapping = {
      inbound: "Add leads to list",
      outbound: "Contact leads from list",
      webbound: "Choose site",
    };
    setDropdownLabel(labelMapping[callType] || "Choose Recipient List");
  };

  const HandleGoalSelect = (SelectedOption) => {
    const isSelected = selectedKnowledgeBaseLinks.find((el) => el?._id === SelectedOption?._id);
    if (!isSelected) {
      setSelectedKnowledgeBaseLinks([...selectedKnowledgeBaseLinks, { ...SelectedOption, checked: true }]);
    } else {
      const unselectedItems = selectedKnowledgeBaseLinks.filter((el) => el?._id !== SelectedOption?._id);
      setSelectedKnowledgeBaseLinks(unselectedItems);
    }
  };




  const onSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const formattedDate = format(selectedDate, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX");
      const body: any = {
        datetime: formattedDate,
        contactId: contactInfo?._id,
        name: contactInfo?.name || '',
        language: selectedLanguage,
        number: contactInfo?.phoneNumber || '',
        callType: selectedCallType,
        voiceType: selectedVoice,
        prompt: selectedPrompt,
        knowledgeBase: selectedKnowledgeBaseLinks.map((el) => el?.vapiUid) || [],
      };

      const createCallPayload = {
        assistantName: "Robi",
        firstMessage: "",
        systemPrompt: selectedPrompt,
        voicemailMessage: "",
        number: contactInfo?.phoneNumber || "",
        fileIds: selectedKnowledgeBaseLinks?.map((el) => el?.vapiUid) || [],
        voiceId: selectedVoice,
        language: selectedLanguage,
        scheduleTime: formattedDate,
      };

      try {
        const { data: createCallRes } = await CrmServices.createCall(createCallPayload);
        if (createCallRes?.data?.id) {
          body.callerId = createCallRes?.data?.id;
          const result = await addCrmCall(body);
          if (result.payload?.statusCode !== "10001") {
            setCheck(!check);
            getCrmCallListById(contactInfo?._id);
          }
        }
      } catch (crmError) {
        console.error("Failed to create CRM call:", crmError);
        toast.error("Failed to create CRM call record");
      }
    } catch (error) {
      console.error("Error: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={Styles.createCallMainSection}>
      <div className="dflexCenter justify-content-between mb-4">
        <p className="cursor-pointer" onClick={() => setCheck(!check)}>
          {/* <FaChevronLeft /> */}
        </p>
        <div className={`d-flex justify-content-end ${Styles.createCallBtn}`}>
          <Button label="Test Robi" variant="filled" icon={<IoCallOutline />} />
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
                value={"Robi"}
                style={{ border: 'none' }}
                disabled
              />
              <input
                type="text"
                className={`f20 graphik-reg my-3 ${Styles.NamePhNoInputField}`}
                placeholder="Enter Phone Number"
                value={currentUser?.business?.phone?.number}
                disabled
              />
              <Row className="align-items-center">
                <Col md={12}>
                  <div className={Styles.radioGroup}>
                    {["inbound", "outbound", "webbound"].map((type) => (
                      <label key={type} className={Styles.radioLabel}>
                        <input
                          type="radio"
                          name="callType"
                          value={type}
                          checked={selectedCallType === type}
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
              <SelectOne
                value={selectedVoice}
                onChange={(e) => {
                  if (e?.isCloneOption) {
                    setShowCloneVoiceModal(true);
                    setSelectedVoice("");
                  } else {
                    setSelectedVoice(e.value);
                  }
                }}
                options={voices}
                placeholder={selectedVoice || 'Select voice'}
                customClasses="createTaskPlaceHolder mb-2"
              />
              <SelectOne
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.value)}
                options={languageOptions}
                placeholder={selectedLanguage ? selectedLanguage : "Language"}
                customClasses="createTaskPlaceHolder mb-2"
              />
              {showDiv && (

                <div className="d-flex align-item-center justify-content-between">
                  <div ref={dropdownRef} className="position-relative">
                    <div className={Styles.DropdownInput}>
                      <input
                        type="text"
                        className={Styles.FieldInput}
                        placeholder={dropdownLabel}
                        onClick={toggleDropdown}
                      />
                      <span className="c-gray">
                        <RiArrowDropDownLine size={30} />
                      </span>
                    </div>
                    {ShowStepDropdown && (
                      <div className={Styles.DropdownMainWrapper}>
                        {crmCallKnowledgeBase?.map((el, index) => (
                          <div className={Styles.DropdownMain} key={index}>
                            <label className="d-flex gap-3 align-items-center mb-1">
                              <input
                                id={el?._id}
                                type="checkbox"
                                className={Styles.InputCheckBox}
                                onChange={() => HandleGoalSelect(el)}
                              />
                              <div className={Styles.StepName}>{el?.knowledgeBase?.name}</div>
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <p className={Styles.addKnowledgeBaseBtn} onClick={() => { }}>
                    <IoAdd className="f20 c-white" />
                  </p>
                </div>
              )

              }

              {
                selectedCallType === "outbound" ?
                  <Row className="align-items-center my-2">
                    <Col md={12}>
                      <div className={Styles.radioGroup}>
                        {["Live Call", "Voicemail"].map((type: "Live Call" | "Voicemail") => (
                          <label key={type} className={Styles.radioLabel}>
                            <input
                              type="radio"
                              name="callMode"
                              value={type}
                              checked={selectedCallOpt === type}
                              onChange={(e) => setSelectedCallOpt(type)}
                            />
                            <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                          </label>
                        ))}
                      </div>
                    </Col>
                  </Row>
                  :
                  ''
              }

            </Col>
          </Row>
        </div>
        <div>

        </div>
        <div className={Styles.OverviewFieldRow}>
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
            <Col md={7} className="mb-3">
              {" "}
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
              {" "}
            </Col>
            <Col md={4}>
              <div ref={knowledgeBaseDropdownRef} className="position-relative">
                <div className={Styles.DropdownInput}>
                  <input
                    type="text"
                    className={Styles.FieldInput}
                    placeholder="Knowledge Base"
                    onClick={toggleKnowledgeBaseDropdown}
                  />
                  <span className="c-gray">
                    <RiArrowDropDownLine size={30} />
                  </span>
                </div>
                {showKnowledgeBaseDropdown && (
                  <div className={Styles.DropdownMainWrapper}>
                    {crmCallKnowledgeBase?.map((el, index) => (
                      <div className={Styles.DropdownMain} key={index}>
                        <label className="d-flex gap-3 align-items-center mb-1">
                          <input
                            id={el?._id}
                            type="checkbox"
                            className={Styles.InputCheckBox}
                            onChange={() => HandleGoalSelect(el)}
                          />
                          <div className={Styles.StepName}>{el?.fileName}</div>
                        </label>
                      </div>
                    ))}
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
        {selectedPrompt && (
          <div className={Styles.OverviewFieldRow}>
            <Row className="align-items-center">
              {/* <Col md={12}>
                <p className="f20 graphik-reg border-Bottom-for-Tag">{selectedPrompt}</p>
              </Col> */}
              <Col md={12} className="mt-3">
                <QuillEditorComponent
                  value={selectedPrompt}
                  setValue={setSelectedPrompt}
                  customClass="mt-1"
                  placeholder="Notes..."
                />
              </Col>
            </Row>
          </div>
        )}
        <div className={Styles.OverviewFieldRow}>
          <Row className="align-items-center">
            <Col md={12} className="d-flex align-items-center justify-content-end">
              <Button label={!isLoading ? "Save" : "Saving..."} type="submit" />
            </Col>
          </Row>
        </div>
      </form>
      <CloneVoiceModal
        show={showCloneVoiceModal}
        setShow={setShowCloneVoiceModal}
      />
      <CrmKnowledgeUploadModal
        show={showUploadFileModal}
        setShow={setShowUploadFileModal}
      />
    </div>
  );
};

export default createCallsRobi;