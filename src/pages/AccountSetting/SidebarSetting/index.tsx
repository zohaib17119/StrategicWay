import { useState } from "react";
import Styles from "./styles.module.scss";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { SlMenu } from "react-icons/sl";
import { RxCross1 } from "react-icons/rx";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import { getDepartmentPluralLabel, getJobsAndDepartmentsPath } from "src/utils/themeSettings";

const SidebarSetting = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const tab = params.get('tab')
  const { permission, user, ThemeSettings } = useAuth();
  const departmentPluralLabel = getDepartmentPluralLabel(ThemeSettings);
  const jobsAndDepartmentsPath = getJobsAndDepartmentsPath(ThemeSettings?.onboarding?.departmentKey);
  const isJobsAndDepartmentsActive = location?.pathname === '/setting/jobs';

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuItemClick = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  // Check permissions for parent sections
  const checkPermissionForAccount = checkpermissionFunction(permission, "account", user?.role_code);
  const checkPermissionForBusiness = checkpermissionFunction(permission, "business", user?.role_code);
  const checkPermissionForContentOrganization = checkpermissionFunction(permission, "contentOrganization", user?.role_code);
  const checkPermissionForConnections = checkpermissionFunction(permission, "connections", user?.role_code);

  // Check permissions for account subsections
  const checkPermissionForEditProfile = checkpermissionFunction(permission, "editProfile", user?.role_code);
  const checkPermissionForPasswordReset = checkpermissionFunction(permission, "passwordReset", user?.role_code);
  const checkPermissionForTwoFactorAuth = checkpermissionFunction(permission, "twoFactorAuthentication", user?.role_code);
  const checkPermissionForAccountSync = checkpermissionFunction(permission, "accountSync", user?.role_code);

  // Check permissions for business subsections
  const checkPermissionForManageBusiness = checkpermissionFunction(permission, "manageBusiness", user?.role_code);
  const checkPermissionForManageEmployees = checkpermissionFunction(permission, "manageEmployees", user?.role_code);
  const checkPermissionForRolesPermissions = checkpermissionFunction(permission, "rolesAndPermissions", user?.role_code);
  const checkPermissionForJobsAndDepartment = checkpermissionFunction(permission, "JobsAndDepartments", user?.role_code);
  const checkPermissionForIntegrateExternalData = checkpermissionFunction(permission, "integrateExternalData", user?.role_code);
  const checkPermissionForEventTypesAndLayouts = checkpermissionFunction(permission, "eventTypesAndLayouts", user?.role_code);

  // Check permissions for content organization subsections
  const checkPermissionForSurveyCategories = checkpermissionFunction(permission, "SurveysAdmin", user?.role_code);
  const checkPermissionForModulesCategories = checkpermissionFunction(permission, "learningAdmin", user?.role_code);

  // Check permissions for connections subsections
  const checkPermissionForDirectReports = checkpermissionFunction(permission, "account", user?.role_code);

  // Helper function for locked items
  const renderLockedItem = (text) => (
    <li id="cursor-not-allowed" className="d-flex align-items-center justify-content-between c-gray">
      {text}
      <IconButton
        icon={<FaLock className={`${Styles.lockIcon} mx-2 f19 c-gray`} />}
        content="Upgrade to get access"
        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
        tooltipPlacement="auto"
      />
    </li>
  );

  return (
    <>
      <div className={Styles.SettingSidebarMainWrapper}>
        <div className={Styles.menuIcon} onClick={toggleMenu}>
          {isMenuOpen ? <RxCross1 /> : <SlMenu />}
        </div>
        <ul className={isMenuOpen ? Styles.SettingSidebarMain : ""}>
          {/* Account Section */}
          {checkPermissionForAccount === "show" || checkPermissionForAccount === "lock" ? (
            <li>
              <div className="f20 graphik-medium">Account</div>
              <ul>
                {checkPermissionForEditProfile === "show" ? (
                  <li
                    onClick={() => handleMenuItemClick(`/setting`)}
                    className={location?.pathname === '/setting' ? Styles.active : ''}
                  >
                    Edit Profile
                  </li>
                ) : checkPermissionForEditProfile === "lock" ? (
                  renderLockedItem("Edit Profile")
                ) : null}

                {checkPermissionForPasswordReset === "show" ? (
                  <li
                    className={(location?.pathname === '/setting/reset-password' || location?.pathname === '/setting/password-reset' || location?.pathname === '/setting/otp' || location?.pathname === '/setting/new-password') ? Styles.active : ''}
                    onClick={() => handleMenuItemClick(`/setting/reset-password`)}
                  >
                    Password Reset
                  </li>
                ) : checkPermissionForPasswordReset === "lock" ? (
                  renderLockedItem("Password Reset")
                ) : null}

                {checkPermissionForTwoFactorAuth === "show" ? (
                  <li
                    onClick={() => handleMenuItemClick(`/setting/twofactor-auth`)}
                    className={location?.pathname === '/setting/twofactor-auth' ? Styles.active : ''}
                  >
                    Two Factor Authentication
                  </li>
                ) : checkPermissionForTwoFactorAuth === "lock" ? (
                  renderLockedItem("Two Factor Authentication")
                ) : null}

                {checkPermissionForAccountSync === "show" ? (
                  <li
                    onClick={() => handleMenuItemClick(`/setting/account-sync`)}
                    className={location?.pathname === '/setting/account-sync' ? Styles.active : ''}
                  >
                    Account Sync
                  </li>
                ) : checkPermissionForAccountSync === "lock" ? (
                  renderLockedItem("Account Sync")
                ) : null}
              </ul>
            </li>
          ) : null}

          {/* Business Section */}
          {checkPermissionForBusiness === "show" || checkPermissionForBusiness === "lock" ? (
            <li>
              <div className="f20 graphik-medium">Business</div>
              <ul>
                {checkPermissionForManageBusiness === "show" ? (
                  <li onClick={() => navigate(`/setting/manage-business?step=1`)}>
                    Manage Business
                  </li>
                ) : checkPermissionForManageBusiness === "lock" ? (
                  renderLockedItem("Manage Business")
                ) : null}

                {checkPermissionForManageEmployees === "show" ? (
                  <li
                    onClick={() => navigate(`/setting/manage-users`)}
                    className={location?.pathname === '/setting/manage-users' ? Styles.active : ''}
                  >
                    Manage Users
                  </li>
                ) : checkPermissionForManageEmployees === "lock" ? (
                  renderLockedItem("Manage Employees")
                ) : null}

                {checkPermissionForRolesPermissions === "show" ? (
                  <li
                    onClick={() => navigate(`/setting/manage-business?step=5`)}
                    className={location?.pathname === '/setting/manage-business?step=5' ? Styles.active : ''}
                  >
                    Roles and Permissions
                  </li>
                ) : checkPermissionForRolesPermissions === "lock" ? (
                  renderLockedItem("Roles and Permissions")
                ) : null}

                {checkPermissionForJobsAndDepartment === "show" ? (
                  <li
                    className={isJobsAndDepartmentsActive ? Styles.active : ''}
                    onClick={() => handleMenuItemClick(jobsAndDepartmentsPath)}
                  >
                    Jobs and {departmentPluralLabel}
                  </li>
                ) : checkPermissionForJobsAndDepartment === "lock" ? (
                  renderLockedItem(`Jobs and ${departmentPluralLabel}`)
                ) : null}

                {checkPermissionForIntegrateExternalData === "show" ? (
                  <li
                    onClick={() => navigate(`/setting/getcrmdata`)}
                    className={location?.pathname === '/setting/getcrmdata' ? Styles.active : ''}
                  >
                    Integrate External Data
                  </li>
                ) : checkPermissionForIntegrateExternalData === "lock" ? (
                  renderLockedItem("Integrate External Data")
                ) : null}

                {checkPermissionForEventTypesAndLayouts === "show" ? (
                  <li
                    onClick={() => navigate(`/setting/event-type`)}
                    className={location?.pathname === '/setting/event-type' ? Styles.active : ''}
                  >
                    Event Types And Layouts
                  </li>
                ) : checkPermissionForEventTypesAndLayouts === "lock" ? (
                  renderLockedItem("Event Types And Layouts")
                ) : null}

                {checkPermissionForManageBusiness === "show" ? (
                  <li
                    onClick={() => navigate(`/setting/templates-editor`)}
                    className={location?.pathname === '/setting/templates-editor' ? Styles.active : ''}
                  >
                    Templates Editor
                  </li>
                ) : null}
              </ul>
            </li>
          ) : null}

          {/* Content Organization Section */}
          {checkPermissionForContentOrganization === "show" || checkPermissionForContentOrganization === "lock" ? (
            <li>
              <div className="f20 graphik-medium">Content Organization</div>
              <ul>
                {checkPermissionForSurveyCategories === "show" ? (
                  <li
                    onClick={() => handleMenuItemClick(`/setting/content-organization?tab=surveys`)}
                    className={(location?.pathname === '/setting/content-organization' && tab === "surveys") ? Styles.active : ''}
                  >
                    Survey Categories
                  </li>
                ) : checkPermissionForSurveyCategories === "lock" ? (
                  renderLockedItem("Survey Categories")
                ) : null}

                {checkPermissionForModulesCategories === "show" ? (
                  <li
                    onClick={() => handleMenuItemClick(`/setting/content-organization?tab=learning-modules`)}
                    className={(location?.pathname === '/setting/content-organization' && tab === "learning-modules") ? Styles.active : ''}
                  >
                    Module Categories
                  </li>
                ) : checkPermissionForModulesCategories === "lock" ? (
                  renderLockedItem("Module Categories")
                ) : null}
              </ul>
            </li>
          ) : null}

          {/* Connections Section */}
          {checkPermissionForConnections === "show" || checkPermissionForConnections === "lock" ? (
            <li>
              <div className="f20 graphik-medium">Connections</div>
              <ul>
                {checkPermissionForDirectReports === "show" ? (
                  <li
                    className={location?.pathname === '/setting/direct-reports' ? Styles.active : ''}
                    onClick={() => navigate(`/setting/direct-reports`)}
                  >
                    Direct Reports
                  </li>
                ) : checkPermissionForDirectReports === "lock" ? (
                  renderLockedItem("Direct Reports")
                ) : null}
              </ul>
            </li>
          ) : null}
        </ul>
      </div>
    </>
  );
};

export default SidebarSetting;
