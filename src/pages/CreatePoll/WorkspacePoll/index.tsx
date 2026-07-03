import { useState, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./WorkspacePoll.css";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { IoCloseOutline } from "react-icons/io5";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import { Form } from "react-bootstrap";
import Styles from "./style.module.scss";
import Switch from "src/components/common/Switch";
import { toast } from 'react-toastify';
import { useAppSelector, AppDispatch, RootState } from "src/store";
import { IoIosArrowBack } from "react-icons/io";
import { useCustomEvent } from "@100mslive/react-sdk";
import { useDispatch } from "react-redux";
import { handleSetWorkspacePollFolder } from "src/store/apps/workspace";
import { useFireStore } from "src/hooks/useFirestore";
import uniq from "lodash/uniq";
import { SendMessageToUsers } from "src/types/notification";
import { sendUserNotificationAction } from "src/store/apps/notification";

//create the poll
const index = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { createPoll } = useWorkspace();
  const workspace_id = params.get("workspace_id");
  const { permission, user } = useAuth();
  const dispatch = useDispatch<AppDispatch>();
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const folderPolls = useAppSelector((state: RootState) => state.Workspace.folderPolls);

  const [inputFields, setInputFields] = useState([
    {
      name: "",
      image_url: "",
      count: 0,
    },
  ]);
  const [Question, setQuestion] = useState("");
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [chartType, setChartType] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);

  const chartTypes = [
    {
      name: "Bar",
      value: "BAR",
    },
    {
      name: "Vertical Bar",
      value: "VERTICAL_BAR",
    },
    {
      name: "Pie",
      value: "PIE",
    },
  ];
  // Real-time poll creation event handler
  const createPollEvent = useCallback(
    (newPoll) => {
      dispatch(handleSetWorkspacePollFolder([ ...folderPolls, newPoll]));
    },
    [folderPolls]
  );

  const { sendEvent: handleCreatePollEvent } = useCustomEvent({
    type: "CREATE_POLL",
    onEvent: createPollEvent,
  });

  const addPoll = async (event) => {
    event.preventDefault();

    // check if any of the input fields is empty or send toast
    if (inputFields.some((field) => field.name === "")) {
      toast.error("Please fill all the input fields");
      return;
    }

    // check if the question is empty or send toast
    if (Question === "") {
      toast.error("Please fill the question field");
      return;
    }

    // check if the chart type is empty or send toast
    if (!chartType) {
      toast.error("Please select a chart type");
      return;
    }

    const body = {
      workspaceId: workspace_id,
      question: Question,
      allow: allowMultiple,
      options: inputFields,
      chartType: chartType || "BAR",
      anonymous: anonymous,
      isDeleted: false,
      businessId: user.businessId,
      createdBy: user._id,
      updatedBy: user._id,
    };

    setLoading(true);
    try {
      const createdPoll = await createPoll(body);
      // Trigger real-time update
      handleCreatePollEvent(createdPoll);

      // Send notification
      const CoHostAndParticipants = workspace?.workspacesession?.participants?.map((el) => el?._id) || [];
      const FilterWorkspacePeoples = uniq([...CoHostAndParticipants, workspace?.host]).filter((el) => el !== user?._id);
      const notificationData: SendMessageToUsers = {
        userIds: FilterWorkspacePeoples,
        type: "notification",
        title: `Workspace Poll created`,
        notificationMessage: `has created a new poll in <b>"${workspace?.name}"</b>`,
        body: `has created a new poll in <b>"${workspace?.name}"</b>`,
        isInApp: true,
        isPush: true,
        isSilent: false,
        button_action: {
          url: `/workspacesfile/workspacepoll?workspace_id=${workspace_id}`,
          buttonText: "View poll",
        },
        inAppRedirect: `/workspacesfile/workspacepoll?workspace_id=${workspace_id}`,
        icon: "",
        sound: "sound",
        click_action: "",
      };
      dispatch(sendUserNotificationAction(notificationData));

      toast.success("Poll created successfully!");

      // Reset form
      setQuestion("");
      setInputFields([{ name: "", image_url: "", count: 0 }]);
      setAllowMultiple(false);
      setChartType("");
      setAnonymous(false);
      navigate(`/workspacesfile/workspacepoll?workspace_id=${workspace_id}`);
    } catch (error) {
      console.error("Poll creation error:", error);
      toast.error("Failed to create poll");
    } finally {
      setLoading(false);
    }
  };

  // Debug folderPolls updates

  const onChange = (e: any, index: number) => {
    const newinputFields = [...inputFields];
    newinputFields[index].name = e.target.value;
    setInputFields(newinputFields);
  };

  const addMore = () => {
    setInputFields([
      ...inputFields,
      {
        name: "",
        image_url: "",
        count: 0,
      },
    ]);
  };

  const removeInput = (index: number) => {
    if (inputFields.length > 1) {
      const newinputFields = [...inputFields];
      newinputFields.splice(index, 1);
      setInputFields(newinputFields);
    }
  };

  const isFormValid = () => {
    return (
      Question.trim() !== "" &&
      inputFields.every(field => field.name.trim() !== "") &&
      chartType !== ""
    );
  };

  return (
    <>
      <div className="mt-3">
        <WorkspaceHeader />
      </div>

      <div className={`d-flex justify-content-between m-2 ${Styles.pollsWrap}`}>
        <div className="mt-3">
          <Form>
            <input
              type="text"
              onChange={(e) => setQuestion(e.target.value)}
              value={Question}
              placeholder="Type question here"
              className={`${Styles.workspace_poll_input} ${Styles.question_input_height}`}
            />
            <div className="pt-1 mt-md-4 d-flex flex-column align-items-start">
              {inputFields?.map((inp, index) => {
                return (
                  <div className={`${Styles.input_container}`} key={index}>
                    <input
                      type="text"
                      value={inputFields[index].name}
                      onChange={(e) => onChange(e, index)}
                      placeholder="Enter poll option..."
                      className={`${Styles.input_field}`}
                    />
                    {inputFields[index]?.name && (
                      <div className={`${Styles.close_icon}`}
                        onClick={() => removeInput(index)}
                        style={{
                          opacity: inputFields.length > 1 ? 1 : 0.8,
                          cursor: inputFields.length > 1 ? 'pointer' : 'not-allowed'
                        }}>
                        <IoCloseOutline className={`c-white`} style={{ height: "18px", width: "18px" }} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              onClick={addMore}
              className="c-primary mt-4 f20 graphik-medium cursor-pointer"
            >
              + Add option
            </div>

            <div className="mt-3">
              <div className="d-flex align-items-center mt-md-5">
                <Switch
                  isOn={allowMultiple}
                  handleToggle={() => setAllowMultiple(!allowMultiple)}
                  customSwitchLabelClasses={`${Styles.customSwitchLabel} ${allowMultiple ? Styles.customSwitchLabelActive : ''}`}
                  customSwitchButtonClasses={`${Styles.customSwitchButtonClasses}`}
                />
                <div className="f20 graphik-reg mx-2">
                  Allow multiple poll answers
                </div>
              </div>
            </div>

            <Form.Group className="my-3">
              <Form.Label>Poll Type</Form.Label>
              <div className="d-flex flex-row align-items-center">
                {chartTypes.map((type, index) => {
                  const radioId = `radio-${type.name}-${index}`;
                  return (
                    <div key={radioId} className="me-2 f18 graphik-reg d-flex align-items-center">
                      <input
                        id={radioId}
                        type="radio"
                        name="pollType"
                        onChange={() => setChartType(type.value)}
                        checked={chartType === type.value}
                      />
                      <label htmlFor={radioId} className="mx-1">{type.name}</label>
                    </div>
                  );
                })}
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Poll options</Form.Label>
              <div className="my-1 f18 graphik-reg">
                <Form.Check
                  id="anonymousVotingCheckbox"
                  onChange={(e) => {
                    setAnonymous(e.target.checked);
                  }}
                  type="checkbox"
                  label="Allow anonymous voting"
                  className={`${Styles.customCheckbox}`}
                />
              </div>

              <Button
                label={"Create Poll"}
                customClasses="changer mt-3 f20 border border-0"
                isLoading={loading}
                onClick={(e) => addPoll(e)}
                style={{
                  width: "200px",
                  height: "40px",
                  background: isFormValid() ? "#000000" : "#cccccc",
                  color: "#ffffff",
                  opacity: isFormValid() ? 1 : 0.7,
                  cursor: isFormValid() ? "pointer" : "not-allowed",
                }}
                disabled={!isFormValid() || loading}
              />
            </Form.Group>
          </Form>
        </div>
        <div className={Styles.pollBtns}>
          <button
            onClick={() => navigate(`/workspacesfile/workspacepoll?workspace_id=${workspace_id}`)}
            type="button"
            className="c-primary mx-2 mb-4 d-flex align-items-center"
          >
            <IoIosArrowBack className="f20" />
            <span className="f20 graphik-medium">All polls</span>
          </button>
          <button
            onClick={() => navigate(-1)}
            type="button"
            className={`${Styles.cancel_button} c-secondary f20 d-flex align-items-center mt-4 mb-2`}
          >
            <span>Cancel</span>
          </button>
        </div>
      </div>

    </>
  );
};

export default index;
