import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./RecruitingLayout.css";
import { useAuth } from "src/hooks/useAuth";

const CareerSiteLayout = () => {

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
  const { permission, user } = useAuth();


  return (
    <div className="mainWrapper">
      <div className="recruiting_main_container">
        <div className="Recruitingmain">
          <div className="recruitingdashboard_main_wrapper">
            <div className="recruiting_header">
              <div className="recruiting_header_tabs">
                <ul>
                  {permission['recruitmentAdmin'] ? (
                    <>
                      {value === 1 ? (
                        <li
                          onClick={() => handleClick(1)}
                          className="toggle_before"
                        >
                          <Link
                            to="/career/careerSite/get-career-sites"
                            style={{ color: "black" }}
                          >
                            {" "}
                            Created Sites
                          </Link>
                        </li>
                      ) : (
                        <li onClick={() => handleClick(1)} className="toggle_after">
                          <Link
                            to="/career/careerSite/get-career-sites"
                            style={{ color: "black" }}
                          >
                            Created Sites{" "}
                          </Link>
                        </li>
                      )} </>) : null}
                  {permission['recruitmentAdmin'] ? (
                    <>
                      {value === 2 ? (
                        <li
                          onClick={() => handleClick(2)}
                          className="toggle_before"
                        >
                          <Link to="/career/careersite/templates-list" style={{ color: "black" }}>
                            {" "}
                            Templates{" "}
                          </Link>
                        </li>
                      ) : (
                        <li onClick={() => handleClick(2)} className="toggle_after">
                          <Link to="/career/careersite/templates-list" style={{ color: "black" }}>
                            Templates
                          </Link>
                        </li>
                      )}
                    </>
                  ) : null}
                  {permission['recruitmentAdmin'] ? (
                    <>
                      {value === 3 ? (
                        <li
                          onClick={() => handleClick(3)}
                          className="toggle_before"
                        >
                          <Link
                            to="/career/careersite/profile"
                            style={{ color: "black" }}
                          >
                            Profile{" "}
                          </Link>
                        </li>
                      ) : (
                        <li onClick={() => handleClick(3)} className="toggle_after">
                          <Link
                            to="/career/careersite/profile"
                            style={{ color: "black" }}
                          >
                            Profile
                          </Link>
                        </li>
                      )}
                    </>) : null}
                  {user?.roleId && user?.roleId?.code == 'ADMIN' ? (
                    <>
                      {permission['recruitmentAdmin'] ? (
                        <>
                          {value === 4 ? (
                            <li
                              onClick={() => handleClick(4)}
                              className="toggle_before"
                            >
                              <Link
                                to="/career/careersite/permission"
                                style={{ color: "black" }}
                              >
                                Permission
                              </Link>
                            </li>
                          ) : (
                            <li onClick={() => handleClick(4)} className="toggle_after">
                              <Link
                                to="/career/careersite/permission"
                                style={{ color: "black" }}
                              >
                                Permission
                              </Link>
                            </li>
                          )}
                        </>) : null}
                    </>
                  ) : null}
                  {value === 5 ? (
                    <li
                      onClick={() => handleClick(5)}
                      className="toggle_before"
                    >
                      <Link
                        to="/career/careersite/applications"
                        style={{ color: "black" }}
                      >
                        Applications
                      </Link>
                    </li>
                  ) : (
                    <li onClick={() => handleClick(5)} className="toggle_after">
                      <Link
                        to="/career/careersite/applications"
                        style={{ color: "black" }}
                      >
                        Applications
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
  );
};

export default CareerSiteLayout;
