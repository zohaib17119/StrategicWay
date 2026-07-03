import { useState, useEffect } from "react";
import { NavLink, Outlet, useLocation, useParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useAuth } from "src/hooks/useAuth";
import { AppDispatch, useAppSelector } from "src/store";
import Styles from "./styles.module.scss";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import Heading from "src/components/common/Heading";
import { recruitingDashboardHandler } from "src/store/apps/auth";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";

const SportsRecruitingLayout = () => {
  const location = useLocation();
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { permission, user } = useAuth();
  const selectedDashboard = useAppSelector((state) => state.auth.selectedDashboard);
  //find the sub-domain
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0] || hostname.split(":")[0];

  const tabs = {
    RecruitingDashboard: { value: 1 },
    TeamNeeds: { value: 2 },
    Draft: { value: 3 },
    FreeAgents: { value: 4 },
    Interviews: { value: 5 },
    ScoutingReports: { value: 6 },
  };

  const [value, setValue] = useState(tabs.RecruitingDashboard.value);
  const [isOpen, setIsOpen] = useState<string | null>(null);
  const [toggleHeading, setToggleHeading] = useState("Recruiting Dashboard - Sports")

  //Sports Permission for recruitment
  const checkPermissionForMatchups = checkpermissionFunction(permission, "matchups", user?.role_code)

  const handleClick = (e: number, heading: string) => {
    setValue(e);
    setToggleHeading(heading)
  };

  useEffect(() => {
    switch (location.pathname) {
      case "/sports-recruiting/dashboard":
        setValue(tabs.RecruitingDashboard.value);
        break;
      case "/sports-recruiting/team-needs":
      case `/sports-recruiting/job-detail/${id}`:
      case "/sports-recruiting/add-job":
        setValue(tabs.TeamNeeds.value);
        break;
      case "/sports-recruiting/draft":
      case "/sports-recruiting/add-application":
      case `/sports-recruiting/applicant-detail/${id}`:
        setValue(tabs.Draft.value);
        break;
      case "/sports-recruiting/free-agents":
        setValue(tabs.RecruitingDashboard.value);
        break;
      case "/sports-recruiting/interview":
      case `/sports-recruiting/schedule-interview`:
      case `/sports-recruiting/interview-detail/${id}`:
      case `/sports-recruiting/update-schedule-interview/${id}`:
        setValue(tabs.Interviews.value);
        break;
      case "/sports-recruiting/scouting-reports":
      case "/sports-recruiting/offer-letter":
      case `/sports-recruiting/offer-letter-detail/${id}`:
        setValue(tabs.ScoutingReports.value);
        break;
      default:
        setValue(tabs.RecruitingDashboard.value);
        break;
    }
  }, [location, id]);

  // Handle opening and closing of the dropdown
  const handleMouseEnter = (dropdownId: string) => () => setIsOpen(dropdownId);
  const handleMouseLeave = () => setIsOpen(null);

  // Handle dashboard switch
  const handleDashboardClick = (dashboard: string) => {
    dispatch(recruitingDashboardHandler(dashboard));
  };

  return (
    <>
      <Row
        className={`mb-3 mt-5 ${Styles.addMarginLeft}  d-flex align-items-center justify-content-between`}
      >
        <Col md={6}>
          <Heading label={toggleHeading} className="c-eirie-black f40" />
        </Col>
        <Col md={3}>
          <div
            onMouseEnter={handleMouseEnter("switchBtn")}
            onMouseLeave={handleMouseLeave}
            className={Styles.dropdownMainWrapper}
          >
            <div className={Styles.dropdownMain}>
              <div className={Styles.dropdownName}>
                {selectedDashboard?.length
                  ? "Switch Dashboard"
                  : "Switch Dashboard"}
              </div>
              <div className={Styles.dropdownIcon}>
                {isOpen === "switchBtn" ? <BsChevronUp className="f20 c-eirie-black" /> : <BsChevronDown className="f20 c-eirie-black" />}
              </div>
            </div>
            {isOpen === "switchBtn" && (
              <div className={Styles.dropdownMenuMain}>
                <div
                  className={Styles.dropdownMenuName}
                  onClick={() => handleDashboardClick("Employee")}
                >
                  Employee
                </div>
                {subdomain === "gds" ? null : (
                  checkPermissionForMatchups === "show" ? (
                    <div
                      className={Styles.dropdownMenuName}
                      onClick={() => handleDashboardClick("Sports")}
                    >
                      Sports
                    </div>
                  ) : checkPermissionForMatchups === "lock" ? (
                    <div
                      className={`${Styles.dropdownMenuName} cursor-not-allowed d-flex justify-content-between c-gray`}
                    >
                      Sports
                      <IconButton
                        icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                        content="Upgrade to get access"
                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                        tooltipPlacement="auto"
                      />
                    </div>
                  ) : null
                )}
              </div>
            )}
          </div>
        </Col>
      </Row>

      {/* Main Content with Tabs */}
      <div className={Styles.recruitingMainContainer}>
        <div className={Styles.recruitingMain}>
          <div className={Styles.recruitingDashboardMainWrapper}>
            <div className={Styles.recruitingHeader}>
              <div className={Styles.recruitingHeaderTabs}>
                <ul>
                  {permission["recruitmentAdmin"] && (
                    <li
                      className={
                        value === tabs.RecruitingDashboard.value
                          ? Styles.toggleBefore
                          : Styles.toggleAfter
                      }
                    >
                      <NavLink
                        to="/sports-recruiting/dashboard"
                        className={({ isActive }) =>
                          isActive
                            ? "graphik-semibold f20"
                            : "graphik-reg f20"
                        }
                        onClick={() =>
                          handleClick(tabs.RecruitingDashboard.value, "Recruiting Dashboard - Sports")
                        }
                      >
                        Dashboard
                      </NavLink>
                    </li>
                  )}
                  {permission["recruitmentAdmin"] && (
                    <li
                      className={
                        value === tabs.TeamNeeds.value
                          ? Styles.toggleBefore
                          : Styles.toggleAfter
                      }
                    >
                      <NavLink
                        to="/sports-recruiting/team-needs"
                        className={({ isActive }) =>
                          isActive
                            ? "graphik-semibold f20"
                            : "graphik-reg f20"
                        }
                        onClick={() => handleClick(tabs.TeamNeeds.value, "Team Needs")}
                      >
                        Team Needs
                      </NavLink>
                    </li>
                  )}
                  {permission["recruitmentAdmin"] && (
                    <li
                      className={
                        value === tabs.Draft.value
                          ? Styles.toggleBefore
                          : Styles.toggleAfter
                      }
                    >
                      <NavLink
                        to="/sports-recruiting/draft"
                        className={({ isActive }) =>
                          isActive
                            ? "graphik-semibold f20"
                            : "graphik-reg f20"
                        }
                        onClick={() => handleClick(tabs.Draft.value, "Draft")}
                      >
                        Draft
                      </NavLink>
                    </li>
                  )}
                  {permission["recruitmentAdmin"] && (
                    <li
                      className={
                        value === tabs.FreeAgents.value
                          ? Styles.toggleBefore
                          : Styles.toggleAfter
                      }
                    >
                      <NavLink
                        to="/sports-recruiting/free-agents"
                        className={({ isActive }) =>
                          isActive
                            ? "graphik-semibold f20"
                            : "graphik-reg f20"
                        }
                        onClick={() => handleClick(tabs.FreeAgents.value, "Free Agents")}
                      >
                        Free Agents
                      </NavLink>
                    </li>
                  )}
                  {permission["recruitmentAdmin"] && (
                    <li
                      className={
                        value === tabs.Interviews.value
                          ? Styles.toggleBefore
                          : Styles.toggleAfter
                      }
                    >
                      <NavLink
                        to="/sports-recruiting/interview"
                        className={({ isActive }) =>
                          isActive
                            ? "graphik-semibold f20"
                            : "graphik-reg f20"
                        }
                        onClick={() => handleClick(tabs.Interviews.value, "Interview")}
                      >
                        Interviews
                      </NavLink>
                    </li>
                  )}
                  {permission["recruitmentAdmin"] && (
                    <li
                      className={
                        value === tabs.ScoutingReports.value
                          ? Styles.toggleBefore
                          : Styles.toggleAfter
                      }
                    >
                      <NavLink
                        to="/sports-recruiting/scouting-reports"
                        className={({ isActive }) =>
                          isActive
                            ? "graphik-semibold f20"
                            : "graphik-reg f20"
                        }
                        onClick={() => handleClick(tabs.ScoutingReports.value, "Scouting Reports")}
                      >
                        Scouting Reports
                      </NavLink>
                    </li>
                  )}
                </ul>
              </div>
            </div>
            <div className={Styles.recruitingInner}>
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SportsRecruitingLayout;
