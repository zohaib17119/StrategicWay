import { useEffect, } from "react";
import { Col, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";
import Heading from "../../components/common/Heading";
import Button from "../../components/common/Button";
import { useNavigate } from "react-router-dom";
import Search from "src/components/common/Search";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaArrowCircleRight } from "react-icons/fa";
import SurveyContent from "src/pages/Admin/Survey/SurveyContent";
import { useSurveyTransmission } from "src/hooks/form/useSurveyTransmission";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";

function CreateNew() {
  const navigate = useNavigate();
  const { permission, user } = useAuth();

  const { getSurveyTransmission, store: { surveytransmissions, status } } = useSurveyTransmission();

  useEffect(() => {
    getSurveyTransmission();
  }, []);

  const checkCreateNewEventPermissionByRole = checkpermissionFunction(permission, "events", user?.role_code);
  const checkCreateWorkspacePermissionByRole = checkpermissionFunction(permission, "projectsAdmin", user?.role_code);
  const checkCreateInterviewPermissionByRole = checkpermissionFunction(permission, "recruitment", user?.role_code);
  const checkSurveysPermissionByRole = checkpermissionFunction(permission, "surveys", user?.role_code);
  const checkCoursesPermissionByRole = checkpermissionFunction(permission, "learningAdmin", user?.role_code);
  const checkRewardPermissionByRole = checkpermissionFunction(permission, "rewardsAdmin", user?.role_code) || checkpermissionFunction(permission, "rewardsCommunity", user?.role_code);
  const checkSocialPermissionByRole = checkpermissionFunction(permission, "socialFeed", user?.role_code);
  const checkBCSAdminPermissionByRole = checkpermissionFunction(permission, "BCSAdmin", user?.role_code);
  const checkCreateCampaignPermissionByRole = checkpermissionFunction(permission, "campaignAdmin", user?.role_code);

  return (
    <>
      <Row className="p-0 m-0">
        <Col md={12} lg={6}>
          <div className={Styles.ButtonMainWrapper}>
            <Heading label="Start a Space" variant="heading1" customClasses="my-2" />
            {checkCreateNewEventPermissionByRole == "show" ? (
              <Button
                label="Event"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/create-new-event")}
              />
            ) : (checkCreateNewEventPermissionByRole == "lock" ? (
              <Button
                label="Event"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                disable={true}
                className="f20 cursor-not-allowed graphik-medium"
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />
                }
              />
            ) : null)}
            {checkCreateWorkspacePermissionByRole == "show" ? (
              <Button
                label="Workspace"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/workspaces/createworkspaces")}
              />
            ) : (checkCreateWorkspacePermissionByRole == "lock" ? (
              <Button
                label="Workspace"
                variant="outlined"
                color="darkGrayColor"
                disable={true}
                size="large"
                className="f20 cursor-not-allowed graphik-medium"
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />
                }
              />
            ) : null)}
            {checkCreateInterviewPermissionByRole == "show" ? (
              <Button
                label="Candidate Interview"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/recruiting/interview")}
              />
            ) : (checkCreateInterviewPermissionByRole == "lock" ? (
              <Button
                label="Candidate Interview"
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />
                }
                variant="outlined"
                color="darkGrayColor"
                size="large"
                disable={true}
                className="f20 cursor-not-allowed graphik-medium"
                onClick={() => navigate("/recruiting/interview")}
              />
            ) : null)}
          </div>
        </Col>
        <Col md={12} lg={6}>
          <div className={Styles.ButtonMainWrapper}>
            <Heading label="Create" variant="heading1" customClasses="my-2" />
            {checkSurveysPermissionByRole == "show" ? (
              <Button
                label="Survey"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/surveys")}
                icon={<FaPlus className="f16" />}
              />
            ) : (checkSurveysPermissionByRole == "lock" ? (
              <Button
                label="Survey"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                disable={true}
                className="f20 cursor-not-allowed graphik-medium"
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />}
              />
            ) : null)}
            {checkCoursesPermissionByRole == "show" ? (
              <Button
                label="Course"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/create-new-course")}
              />
            ) : (checkCoursesPermissionByRole == "lock" ? (
              <Button
                label="Course"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 cursor-not-allowed graphik-medium"
                disable={true}
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />}
              />
            ) : null)}
            {checkRewardPermissionByRole == "show" ? (
              <Button
                label="Rewards Program"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/rewards")}
              />
            ) : (checkRewardPermissionByRole == "lock" ? (
              <Button
                label="Rewards Program"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 cursor-not-allowed graphik-medium"
                disable={true}
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />}
              />
            ) : null)}
            {checkSocialPermissionByRole == "show" ? (
              <Button
                label="Community"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/social-feed")}
              />
            ) : (checkSocialPermissionByRole == "lock" ? (
              <Button
                label="Community"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 cursor-not-allowed graphik-medium"
                disable={true}
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />}
              />
            ) : null)}
            {checkCreateCampaignPermissionByRole == "show" ? (
              <Button
                label="Campaign "
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/campaign/create-campaigns")}
              />
            ) : (checkCreateCampaignPermissionByRole == "lock" ? (
              <Button
                label="Campaign "
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 cursor-not-allowed graphik-medium"
                disable={true}
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />}
              />
            ) : null)}
            {checkBCSAdminPermissionByRole == "show" ? (
              <Button
                label="Performance Review"
                icon={<FaPlus className="f16" />}
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 graphik-medium"
                onClick={() => navigate("/setting/direct-reports")}
              />
            ) : (checkBCSAdminPermissionByRole == "lock" ? (
              <Button
                label="Performance Review"
                variant="outlined"
                color="darkGrayColor"
                size="large"
                className="f20 cursor-not-allowed graphik-medium"
                disable={true}
                icon={
                  <IconButton
                    icon={<FiLock className="c-gray f16" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                    tooltipPlacement="top"
                  />}
              />
            ) : null)}
          </div>
        </Col>
      </Row>

      <Row className="p-0 m-0">
        <div style={{ textAlign: "center" }}>
          <hr style={{ width: "100%", color: "#EFEFEF", height: "2px" }} />
        </div>
        <Col lg={6} xl={6}>
          <div className={Styles.InlineTheCompoenet}>
            <Heading label="Recent Added" variant="heading4" />
            <Search
              placeholder="Search"
              icon={true}
              variant="search1"
              iconColor="primary"
              customClasses="AjustTheWidthSearch"
            />
          </div>
        </Col>
        <Col lg={6} xl={6}>
          <div className={`${Styles.InlineTheCompoenet} gap-3`}>
            <RiDeleteBin6Line className={`${Styles.DeleteIcon}`} />
            <Heading variant="heading4" label="See all" customClasses="graphik-reg" />
            <FaArrowCircleRight className={`${Styles.ArrowIcon}`} />
          </div>
        </Col>
        <div style={{ textAlign: "center" }}>
          <hr style={{ width: "100%", color: "#EFEFEF", height: "2px" }} />
        </div>
      </Row>
      {
        checkSurveysPermissionByRole == "show" ? (
          <SurveyContent surveytransmissions={surveytransmissions} status={status} notFoundText={<h4 className="text-center">No Surveys Found!</h4>} />
        ) : (checkSurveysPermissionByRole == "lock" ? (
          <h4 className="text-center">Upgrade to get access</h4>
        ) : null)
      }
    </>

  );
};
export default CreateNew;
