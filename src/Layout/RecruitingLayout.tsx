import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useParams ,useNavigate} from "react-router-dom";
import "./RecruitingLayout.css";
import { useDispatch } from "react-redux";
import { useAuth } from "src/hooks/useAuth";
import { AppDispatch, useAppSelector } from "src/store";
import { Col, Row } from "react-bootstrap";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import { roles } from "src/constants/roles";
import Can from "src/components/Can";
import Styles from './SportsRecruitingLayout/styles.module.scss'
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { recruitingDashboardHandler } from "src/store/apps/auth";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";


const RecruitingLayout = () => {
  const location = useLocation();
  const { id } = useParams();
  const tabs = {
    RecruitingDashboard: {
      value: 1,
    },
    Jobs: {
      value: 2,
    },
    Candidates: {
      value: 3,
    },
    Interviews: {
      value: 4,
    },
    OfferLetters: {
      value: 5,
    },
  };
  const [value, setValue] = useState(tabs.RecruitingDashboard.value);

  const handleClick = (e) => {
    if (e === 1) {
      setValue(tabs.RecruitingDashboard.value);
    } else if (e === 2) {
      setValue(tabs.Jobs.value);
    } else if (e === 3) {
      setValue(tabs.Candidates.value);
    } else if (e === 4) {
      setValue(tabs.Interviews.value);
    } else if (e === 5) {
      setValue(tabs.OfferLetters.value);
    } else if (e === 6) {
      setValue(tabs.OfferLetters.value);
    }
  };
  const selectedDashboard = useAppSelector((state) => state.auth.selectedDashboard);
  const { permission, user, } = useAuth();

  //find the sub-domain
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0] || hostname.split(":")[0];

  //Sports Permission for recruitment
  const checkPermissionForMatchups= checkpermissionFunction(permission,"matchups",user?.role_code)
 

  useEffect(() => {
    if (location?.pathname == "/recruiting/dashboard") setValue(1);
    else if (location?.pathname == "/recruiting/jobs") setValue(2);
    else if (location?.pathname == `/recruiting/job-detail/${id}`) setValue(2);
    else if (location?.pathname == "/recruiting/add-job") setValue(2);
    else if (location?.pathname == "/recruiting/candidates") setValue(3);
    else if (location?.pathname == "/recruiting/add-application") setValue(3);
    else if (location?.pathname == `/recruiting/applicant-detail/${id}`)
      setValue(3);
    else if (location?.pathname == "/recruiting/interview") setValue(4);
    else if (location?.pathname == `/recruiting/schedule-interview`)
      setValue(4);
    else if (location?.pathname == `/recruiting/interview-detail/${id}`)
      setValue(4);
    else if (
      location?.pathname == `/recruiting/update-schedule-interview/${id}`
    )
      setValue(4);
    else if (location?.pathname == "/recruiting/offer-letter-new") setValue(5);
    else if (location?.pathname == "/recruiting/offer-letter") setValue(5);
    else if (location?.pathname == `/recruiting/offer-letter-detail/${id}`)
      setValue(5);
  }, [location]);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<string | null>(null);
  const handleMouseEnter = (dropdownId: string) => () => setIsOpen(dropdownId);
  const handleMouseLeave = () => setIsOpen(null);
  const handleDashboardClick = (dashboard: string) => {
    dispatch(recruitingDashboardHandler(dashboard));
  };
  return (
    <>
      <Row className="addMarginLeft d-flex align-items-center justify-content-between">
        <Col md={6}>
          <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can>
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

      <div className="mainWrapper">
        <div className="recruiting_main_container">
          <div className="Recruitingmain">
            <div className="recruitingdashboard_main_wrapper">
              <div className="recruiting_header">
                <div className="recruiting_header_tabs">
                  <ul>
                    {permission["recruitmentAdmin"] ? (
                      <>
                        {value === 1 ? (
                          <li
                            onClick={() => handleClick(1)}
                            className="toggle_before"
                          >
                            <Link
                              to="/recruiting/dashboard"
                              style={{ color: "black" }}
                            >
                              {" "}
                              Recruiting Dashboard
                            </Link>
                          </li>
                        ) : (
                          <li
                            onClick={() => handleClick(1)}
                            className="toggle_after"
                          >
                            <Link
                              to="/recruiting/dashboard"
                              style={{ color: "black" }}
                            >
                              Recruiting Dashboard{" "}
                            </Link>
                          </li>
                        )}{" "}
                      </>
                    ) : null}
                    {permission["recruitmentAdmin"] ? (
                      <>
                        {value === 2 ? (
                          <li
                            onClick={() => handleClick(2)}
                            className="toggle_before"
                          >
                            <Link
                              to="/recruiting/jobs"
                              style={{ color: "black" }}
                            >
                              {" "}
                              Jobs{" "}
                            </Link>
                          </li>
                        ) : (
                          <li
                            onClick={() => handleClick(2)}
                            className="toggle_after"
                          >
                            <Link
                              to="/recruiting/jobs"
                              style={{ color: "black" }}
                            >
                              Jobs
                            </Link>
                          </li>
                        )}
                      </>
                    ) : null}
                    {permission["recruitmentAdmin"] ? (
                      <>
                        {value === 3 ? (
                          <li
                            onClick={() => handleClick(3)}
                            className="toggle_before"
                          >
                            <Link
                              to="/recruiting/candidates"
                              style={{ color: "black" }}
                            >
                              Candidates{" "}
                            </Link>
                          </li>
                        ) : (
                          <li
                            onClick={() => handleClick(3)}
                            className="toggle_after"
                          >
                            <Link
                              to="/recruiting/candidates"
                              style={{ color: "black" }}
                            >
                              Candidates
                            </Link>
                          </li>
                        )}
                      </>
                    ) : null}
                    {permission["recruitmentAdmin"] ? (
                      <>
                        {value === 4 ? (
                          <li
                            onClick={() => handleClick(4)}
                            className="toggle_before"
                          >
                            <Link
                              to="/recruiting/interview"
                              style={{ color: "black" }}
                            >
                              Interviews
                            </Link>
                          </li>
                        ) : (
                          <li
                            onClick={() => handleClick(4)}
                            className="toggle_after"
                          >
                            <Link
                              to="/recruiting/interview"
                              style={{ color: "black" }}
                            >
                              Interviews
                            </Link>
                          </li>
                        )}
                      </>
                    ) : null}
                    {value === 5 ? (
                      <li
                        onClick={() => handleClick(5)}
                        className="toggle_before"
                      >
                        <Link
                          to="/recruiting/offer-letter"
                          style={{ color: "black" }}
                        >
                          Offer Letters{" "}
                        </Link>
                      </li>
                    ) : (
                      <li
                        onClick={() => handleClick(5)}
                        className="toggle_after"
                      >
                        <Link
                          to="/recruiting/offer-letter"
                          style={{ color: "black" }}
                        >
                          Offer Letters
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
              <div className="recruiting_inner">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecruitingLayout;
