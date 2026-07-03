import React, { lazy, useMemo, useState } from "react";
import { Form, Col, Row } from "react-bootstrap";
import { MdCheck } from "react-icons/md";       // Material Design
import Heading from 'src/components/common/Heading';
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const planImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/campaign/plan-circle.svg";
import {
  interestSegments,
  demoSegments,
} from "src/business/Campaign";
import global from "src/global.module.scss";
import Styles from "../../CreateCampaign/styles.module.scss";
import "../../CreateCampaign/CreateCampaign.css";
import { useLocation, useNavigate } from "react-router-dom";

const Plan: React.FC<{
  control: any;
  watch: any;
  register: any;
  setValue: any;
  reset: any;
  errors: any;
  clearErrors: any;
  campaignInfo: any;
  setCampaignInfo: any;
  workspaceList: any;
  goalList: any;
  selectedWorkspace: any;
  setSelectedWorkspace: any;
  selectedBidType: any;
  setSelectedBidType: any;
  planStepper: any;
  setPlanStepper: any;
  editCampaignPreviewDetails: boolean;
}> = ({
  control,
  watch,
  register,
  setValue,
  reset,
  errors,
  clearErrors,
  campaignInfo,
  setCampaignInfo,
  workspaceList,
  goalList,
  selectedWorkspace,
  setSelectedWorkspace,
  selectedBidType,
  setSelectedBidType,
  planStepper,
  setPlanStepper,
  editCampaignPreviewDetails,
}) => {
    const watchStartDate = watch("plan.schedule.startDate");
    const navigate = useNavigate();
    const location = useLocation(); 

    const workspaceLists = useMemo(() => {
      return [
        { _id: "create-new", name: <span style={{ color: 'var(--primary)' }}>+ Create New Workspace </span> },
        ...workspaceList,
      ];
    }, [workspaceList]);

    const [selectedGoal, setSelectedGoal] = useState(
      campaignInfo?.plan?.campaignGoal
        ? {
          value: campaignInfo?.plan?.campaignGoal,
          label: campaignInfo?.plan?.campaignGoal,
          title: campaignInfo?.plan?.campaignGoal,
        }
        : []
    );
    const [interestsSegments, setInterestsSegments] = useState(
      campaignInfo?.plan?.audienceTargeting?.interestSegmentIds
        ? campaignInfo?.plan?.audienceTargeting?.interestSegmentIds
        : []
    );
    const [demographicSegments, setDemographicSegments] = useState(
      campaignInfo?.plan?.audienceTargeting?.demoSegmentIds
        ? campaignInfo?.plan?.audienceTargeting?.demoSegmentIds
        : []
    );

    const dropdownSelection = (event, selectionType) => {
      if (selectionType == "goal") {
        setSelectedGoal(event);
        setValue("plan.campaignGoal", event?.label);
        clearErrors("plan.campaignGoal");
        setPlanStepper((previousPlanStepperInfo) => ({
          ...previousPlanStepperInfo,
          plan: {
            ...previousPlanStepperInfo?.plan,
            campaignGoalCheck: true,
          },
        }));
      } else if (selectionType == "interestSegmentIds") {
        setInterestsSegments(event);
        setValue("plan.audienceTargeting.interestSegmentIds", event);

        clearErrors("plan.audienceTargeting.interestSegmentIds");
        setPlanStepper((previousPlanStepperInfo) => ({
          ...previousPlanStepperInfo,
          plan: {
            ...previousPlanStepperInfo?.plan,
            campaignWorkspaceCheck: true,
          },
        }));
      } else if (selectionType == "demoSegmentIds") {
        setDemographicSegments(event);
        setValue("plan.audienceTargeting.demoSegmentIds", event);
        clearErrors("plan.audienceTargeting.demoSegmentIds");
        setPlanStepper((previousPlanStepperInfo) => ({
          ...previousPlanStepperInfo,
          plan: {
            ...previousPlanStepperInfo?.plan,
            campaignAudienceCheck: true,
          },
        }));
      }
    };

    const handleWorkSpaceChange = (e: any) => {
      if (e.value === 'create-new') {
        navigate("/workspaces/createworkspaces", { state: { compaignPath: location.pathname } });
      }
      else {
        setValue("plan.workspace", e?._id);
        clearErrors("plan.workspace");
        setSelectedWorkspace(e);
      }
    }

    return (
      <>
        <div className={Styles.planMain}>
          <div className={`${Styles.headingWithImg} ${global.dflexCenter}`}>
            <div className={global.roundImg55}>
              <img fetchPriority="high" decoding="async"loading="lazy" src={planImage} alt="headingImg" className={global.fullImg} />
            </div>
            <div>
              <Heading
                label="Plan"
                variant="heading2"
                customClasses="graphik-semibold"
              />
            </div>
          </div>

          <div className="crt_cmpgn_plan__ ">
            <Row className="mb-3">
              <div className="_header_title_plan_pr"></div>
              {editCampaignPreviewDetails ? null : (
                <div className="Position_crt_cmgn">
                  <div className="campaign_goal_check_pr AddMarjinTopFOrInputFields">
                    <div className="campaign_goal_check_possess_ch">
                      {planStepper?.plan?.campaignNameCheck ? (
                        <div className="campaign_goal_check_alter">
                          <MdCheck className="cmpgn_check_icon_alter" />
                        </div>
                      ) : (
                        <div className="campaign_goal_check">
                          <MdCheck className="cmpgn_check_icon" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="position_h3_pr AddMarjinTopFOrInputFields">
                    <Form.Group as={Col} md="12" className="text-left">
                      <Form.Label className="fieldLabel f26 addTopmargin">
                        Campaign Name
                      </Form.Label>
                      <InputField
                        control={control}
                        type="text"
                        name="plan.campaignName"
                        placeholder="Campaign Name"
                        haveMarginVertical={false}
                        color="transparent"
                        varaint="borderBottom"
                        onBlur={() =>
                          setPlanStepper((previousPlanStepperInfo) => ({
                            ...previousPlanStepperInfo,
                            plan: {
                              ...previousPlanStepperInfo?.plan,
                              campaignScheduleCheck: true,
                            },
                          }))
                        }
                        customClass="AjustTheCreateCampFontSizeAccToXD"
                      />
                    </Form.Group>
                  </div>
                </div>
              )}

              <div className="Position_crt_cmgn">
                <div className="campaign_goal_check_pr AddMarjinTopFOrInputFields">
                  <div className="campaign_goal_check_possess_ch">
                    {planStepper?.plan?.campaignGoalCheck ? (
                      <div className="campaign_goal_check_alter">
                        <MdCheck className="cmpgn_check_icon_alter" />
                      </div>
                    ) : (
                      <div className="campaign_goal_check">
                        <MdCheck className="cmpgn_check_icon" />
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className="position_h3_pr AddMarjinTopFOrInputFields"
                  id="campaigngoal"
                >
                  <Form.Group as={Col} md="12" className="text-left">
                    <Form.Label className="fieldLabel f26 addTopmargin">
                      Campaign Goal
                    </Form.Label>
                    <SelectOne
                      value={selectedGoal}
                      options={goalList}
                      placeholder="Select campaign goal"
                      variant="bottomOutline"
                      getOptionLabel={(option) => option.name}
                      getOptionValue={(option) => option.name}
                      onChange={(e: any) => dropdownSelection(e, "goal")}
                      customClasses="createCampaignPlaceholder"
                    />
                    <p className="c-secondary f16">
                      {errors?.plan?.campaignGoal?.message}
                    </p>
                  </Form.Group>
                </div>
              </div>
              {editCampaignPreviewDetails ? null : (
                <div className="Position_crt_cmgn">
                  <div className="campaign_goal_check_pr AddMarjinTopFOrInputFields">
                    <div className="campaign_goal_check_possess_ch">
                      {planStepper?.plan?.campaignWorkspaceCheck ? (
                        <div className="campaign_goal_check_alter">
                          <MdCheck className="cmpgn_check_icon_alter" />
                        </div>
                      ) : (
                        <div className="campaign_goal_check">
                          <MdCheck className="cmpgn_check_icon" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className="position_h3_pr AddMarjinTopFOrInputFields"
                    id="campaigngoal"
                  >
                    <Form.Group as={Col} md="12" className="text-left ">
                      <Form.Label className="fieldLabel f26 addTopmargin">
                        Choose a Workspace
                      </Form.Label>
                      <SelectOne
                        value={selectedWorkspace}
                        options={workspaceLists}
                        placeholder="Select a Workspace"
                        variant={"bottomOutline"}
                        onChange={handleWorkSpaceChange}
                        customClasses="createCampaignPlaceholder"
                      />
                      {errors?.plan?.workspace && (
                        <p className="c-secondary f16">
                          {errors?.plan?.workspace?.message}
                        </p>
                      )}
                    </Form.Group>
                  </div>
                </div>
              )}
              {/* ==================Audience Targeting=========================== */}
              <div className="Audience_targeting" id="audiencetargeting">
                <div className="campaign_goal_check_pr">
                  <div className="campaign_goal_check_possess_ch">
                    {planStepper?.plan?.campaignAudienceCheck ? (
                      <div className="campaign_goal_check_alter">
                        <MdCheck className="cmpgn_check_icon_alter" />
                      </div>
                    ) : (
                      <div className="campaign_goal_check">
                        <MdCheck className="cmpgn_check_icon" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="position_h3_pr">
                  <Row>
                    <div>
                      <Form.Group as={Col} md="12" className="text-left">
                        <Form.Label className="fieldLabel f26 addTopmargin">
                          Choose Interest Segments
                        </Form.Label>
                        <SelectOne
                          value={interestsSegments}
                          placeholder="Select interest Segments"
                          options={interestSegments}
                          onChange={(e: any) => {
                            dropdownSelection(e, "interestSegmentIds");
                          }}
                          multiple={true}
                          variant="bottomOutline"
                          customClasses="createCampaignPlaceholder"
                        />
                        {errors?.plan?.audienceTargeting?.interestSegmentIds && (
                          <p className="c-secondary f16">
                            Please select interest segments
                          </p>
                        )}
                      </Form.Group>
                    </div>

                    <div className="mt-3">
                      <Form.Group as={Col} md="12" className="text-left">
                        <Form.Label className="fieldLabel f26">
                          Choose Demographic Segments
                        </Form.Label>
                        <SelectOne
                          value={demographicSegments}
                          placeholder="Select demographic Segments"
                          options={demoSegments}
                          onChange={(e: any) => {
                            dropdownSelection(e, "demoSegmentIds");
                          }}
                          multiple={true}
                          variant="bottomOutline"
                          customClasses="createCampaignPlaceholder"
                        />
                        {errors?.plan?.audienceTargeting?.demoSegmentIds && (
                          <p className="c-secondary f16">
                            Please select demographic segments
                          </p>
                        )}
                      </Form.Group>
                    </div>
                  </Row>
                </div>
              </div>
              {/* =========================Schedule============================== */}
              <div className="Audience_targeting" id="schedule">
                <div className="campaign_goal_check_pr">
                  {planStepper?.plan?.campaignScheduleCheck ? (
                    <div className="campaign_goal_check_alter">
                      <MdCheck className="cmpgn_check_icon_alter" />
                    </div>
                  ) : (
                    <div className="campaign_goal_check">
                      <MdCheck className="cmpgn_check_icon" />
                    </div>
                  )}
                </div>
                <div className="position_h3_pr">
                  <div className="campaign_h3">
                    <Heading label="Schedule" variant="heading3" />
                  </div>
                  <Row>
                    <Form.Group as={Col} md="4" className="text-left my-2 f20">
                      <Form.Label className="fieldLabel f24 ">Start Date</Form.Label>

                      <InputField
                        control={control}
                        type="date"
                        name="plan.schedule.startDate"
                        min={new Date().toISOString().split("T")[0]}
                        placeholder="Start Date"
                        haveMarginVertical={false}
                        color="transparent"
                        varaint="borderBottom"
                      />
                    </Form.Group>
                    <Form.Group as={Col} md="4" className="text-left my-2 f20">
                      <Form.Label className="fieldLabel f24">
                        End Date
                      </Form.Label>
                      <InputField
                        control={control}
                        type="date"
                        name="plan.schedule.endDate"
                        min={
                          watchStartDate
                            ? new Date(watchStartDate).toISOString().split("T")[0]
                            : new Date().toISOString().split("T")[0]
                        }
                        placeholder="End Date"
                        haveMarginVertical={false}
                        color="transparent"
                        varaint="borderBottom"
                        disabled={watchStartDate == "" ? true : false}
                      />
                    </Form.Group>
                  </Row>
                </div>
              </div>
              <div className="Position_crt_cmgn campaignBudgets">
                <div className="campaign_goal_check_pr ">
                  <div className="campaign_goal_check_possess_ch">
                    {planStepper?.plan?.campaignBudgetCheck ? (
                      <div className="campaign_goal_check_alter">
                        <MdCheck className="cmpgn_check_icon_alter" />
                      </div>
                    ) : (
                      <div className="campaign_goal_check">
                        <MdCheck className="cmpgn_check_icon" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="w-100">
                  <div className="position_h3_pr " id="Budget">
                    <Form.Group
                      as={Col}
                      md="12"
                      className="text-left my-2"
                      controlId="budgetValidation"
                    >
                      <Form.Label className="fieldLabel f26">Budget</Form.Label>

                      <InputField
                        control={control}
                        type="number"
                        name="plan.budget"
                        placeholder="Budget"
                        haveMarginVertical={false}
                        color="transparent"
                        varaint="borderBottom"
                        disabled={true}
                        customClass="AjustTheCreateCampFontSizeAccToXD"
                      />
                    </Form.Group>
                  </div>
                </div>
              </div>
            </Row>
          </div>
        </div>
      </>
    );
  };

export default Plan;
