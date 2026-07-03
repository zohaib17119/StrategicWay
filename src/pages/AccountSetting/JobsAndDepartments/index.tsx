import { lazy, useEffect, useState } from "react";
import { Col, Row, Tab, Tabs } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { openJobsAction } from "src/store/apps/recruitment";
import { AppDispatch } from "src/store";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDepartment } from "src/hooks/form/useDepartment";
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));
import DepartmentModalBody, {
  IDepartmentModalFor,
} from "./DepartmentModalBody";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";
import { getDepartmentPluralLabel, getDepartmentSingularLabel, getDepartmentCategoryValue, getJobsAndDepartmentsPath } from "src/utils/themeSettings";

const JobsAndDepartmentss = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { permission, user, ThemeSettings } = useAuth();
  const departmentLabel = getDepartmentSingularLabel(ThemeSettings);
  const departmentPluralLabel = getDepartmentPluralLabel(ThemeSettings);
  const departmentCategorySlug = getDepartmentCategoryValue(ThemeSettings?.onboarding?.departmentKey);

  const { openJobs } = useSelector((state: any) => state.recruitment);
  const {
    getDepartments,
    store: { departments },
  } = useDepartment(null);
  const [showDepartModal, setShowDepartModal] = useState(false);
  const [modalFor, setModalFor] = useState<IDepartmentModalFor>("create");
  const [selectedDepart, setSelectedDepart] = useState(null);
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();
  const initialTab = searchParams.get("category") === departmentCategorySlug ? departmentPluralLabel : "Jobs";
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  const navigateToJobDetail = (e, jobDetail) => {
    e?.preventDefault();
    navigate(`/recruiting/job-detail/${jobDetail._id}`, {
      state: {
        jobDetail,
      },
    });
  };

  const createDepartment = () => {
    setModalFor("create");
    setSelectedDepart(null);
    setShowDepartModal(true);
  };

  const editDepartment = (id: string) => {
    setModalFor("update");
    setSelectedDepart(id);
    setShowDepartModal(true);
  };

  const deleteDepartment = (id: string) => {
    setModalFor("delete");
    setSelectedDepart(id);
    setShowDepartModal(true);
  };

  useEffect(() => {
    dispatch(openJobsAction(1));
    getDepartments();
  }, []);
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const nextActiveTab = categoryParam === departmentCategorySlug ? departmentPluralLabel : "Jobs";
    setActiveTab(nextActiveTab);
  }, [searchParams, departmentCategorySlug, departmentPluralLabel]);
  const checkPermissionForJobs = checkpermissionFunction(permission, "JobsAndDepartments", user?.role_code)
  const checkPermissionForEditDeleteJobs = checkpermissionFunction(permission, "editdeleteJobs", user?.role_code)
  const checkPermissionForAddJobs = checkpermissionFunction(permission, "addJobs", user?.role_code)
  const checkPermissionForDepartment = checkpermissionFunction(permission, "JobsAndDepartments", user?.role_code)
  const checkPermissionForAddDepartments = checkpermissionFunction(permission, "addDepartments", user?.role_code)
  const checkPermissionForEditDeleteDepartment = checkpermissionFunction(permission, "editdeleteDepartment", user?.role_code)

  return (
    <div>
      <Tabs
        activeKey={activeTab}
        onSelect={(key) => {
          const nextKey = key ?? "Jobs";
          setActiveTab(nextKey);
          if (nextKey === departmentPluralLabel) {
            navigate(getJobsAndDepartmentsPath(ThemeSettings?.onboarding?.departmentKey), { replace: true });
          } else {
            navigate("/setting/jobs", { replace: true });
          }
        }}
        id="uncontrolled-tab-example"
        className={`${Styles.userAndPerm_tab} rolePage_tabs`}
      >
        {
          checkPermissionForJobs === "show" ? (
            <Tab className={Styles.JobsTab} eventKey="Jobs" title="Jobs">
              <ul className={Styles.listMain}>
                {openJobs?.jobs?.length
                  ? openJobs?.jobs?.map((job) => {
                    return (
                      <li className="py-3" key={job?._id}>
                        <Row>
                          <Col md={7}>
                            <span className="f20 graphik-reg">
                              {job?.jobTitle}
                            </span>
                          </Col>
                          <Col md={5}>
                            {
                              checkPermissionForEditDeleteJobs === 'show' ? (
                                <div className="dflexCenter justify-content-end gap-4">
                                  <span
                                    className="px-2 c-primary graphik-semibold  f20 cursor-pointer"
                                    onClick={(e) => navigateToJobDetail(e, job)}
                                  >
                                    Edit
                                  </span>
                                  <span
                                    className="px-2 c-secondary graphik-semibold f20 cursor-pointer"
                                    onClick={(e) => navigateToJobDetail(e, job)}
                                  >
                                    Delete
                                  </span>
                                </div>
                              ) : (
                                checkPermissionForEditDeleteJobs === 'lock' ? (
                                  <div
                                    className="dflexCenter justify-content-end gap-4 user-offline-opacity2 c-gray f20 graphik-semibold"
                                  >
                                    <span className="px-2 c-primary">
                                      Edit
                                      <IconButton
                                        icon={<FaLock className="mb-3 ms-1 f15 c-gray" />}
                                        content="Upgrade to get access"
                                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                        tooltipPlacement="top"
                                      />
                                    </span>
                                    <span className="px-2 c-secondary" >
                                      Delete
                                      <IconButton
                                        icon={<FaLock className="mb-3 f15 ms-1 c-gray" />}
                                        content="Upgrade to get access"
                                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                        tooltipPlacement="top"
                                      />
                                    </span>
                                  </div>
                                ) : null
                              )
                            }
                          </Col>
                        </Row>
                      </li>
                    );
                  })
                  : ""}
              </ul>
              {
                checkPermissionForAddJobs === "show" ? (
                  <button
                    className="c-primary f20 mt-3"
                    onClick={() => navigate(`/recruiting/add-job`)}
                  >
                    {" "}
                    + Add a Job{" "}
                  </button>
                ) : (
                  checkPermissionForAddJobs === "lock" ? (
                    <>
                      <button
                        className="c-gray user-offline-opacity2 c-gray f20 mt-3"
                      >
                        {" "}
                        + Add a Job{" "}
                      </button>
                      <IconButton
                        icon={<FaLock className="mb-3 f18 c-gray user-offline-opacity2" />}
                        content="Upgrade to get access"
                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                        tooltipPlacement="top"
                      />
                    </>
                  ) : null
                )
              }
            </Tab>
          ) : (checkPermissionForJobs === "lock" ? (
            <Tab className={Styles.JobsTab}
              eventKey="Jobs"
              title={
                <div className="d-inline-flex align-items-center">
                  <IconButton
                    icon={<div style={{ marginBottom: '10px' }} className="user-offline-opacity2 c-gray f20 graphik-semibold">
                      <span>Tasks</span>
                      <FaLock className="ms-2 mb-2" />
                    </div>}
                    content="Upgrade to get access"
                    customClass={`${Styles.cultureditbtn} lockGlobalBtn p-0 bg-transparent border-0`}
                    tooltipPlacement="top"
                  />
                </div>
              }
            >
            </Tab>
          ) : null)
        }
        {
          checkPermissionForDepartment === "show" ? (
            <Tab eventKey={departmentPluralLabel} title={departmentPluralLabel}>
              <div className="mt-4">
                <span className="c-primary cursor-pointer f22" onClick={() => navigate('/setting/backup-departments')}>Backup {departmentPluralLabel}</span>
              </div>
              <ul className={Styles.listMain}>
                {departments?.length
                  ? departments?.map((department) => {
                    return (
                      <li className="py-3" key={department?._id}>
                        <Row>
                          <Col md={7}>
                            <p className="text-capitalize f20 graphik-reg">
                              {department?.title}
                            </p>
                          </Col>
                          <Col md={5}>
                            {
                              checkPermissionForEditDeleteDepartment === 'show' ? (
                                <div className="dflexCenter justify-content-end gap-4">
                                  <span
                                    className="px-2 c-primary graphik-semibold  f20  cursor-pointer"
                                    onClick={() =>
                                      editDepartment(department?._id)
                                    }
                                  >
                                    Edit
                                  </span>
                                  <span
                                    className="px-2 c-secondary graphik-semibold  f20  cursor-pointer"
                                    onClick={() =>
                                      deleteDepartment(department?._id)
                                    }
                                  >
                                    Delete
                                  </span>
                                </div>
                              ) : (
                                checkPermissionForEditDeleteDepartment === 'lock' ? (
                                  <div className="dflexCenter justify-content-end gap-4 user-offline-opacity2 c-gray f20 graphik-semibold">
                                    <span className="px-2 c-primary">
                                      Edit
                                      <IconButton
                                        icon={<FaLock className="mb-3 ms-1 f15 c-gray" />}
                                        content="Upgrade to get access"
                                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                        tooltipPlacement="top"
                                      />
                                    </span>
                                    <span className="px-2 c-secondary">
                                      Delete
                                      <IconButton
                                        icon={<FaLock className="mb-3 f15 ms-1 c-gray" />}
                                        content="Upgrade to get access"
                                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                        tooltipPlacement="top"
                                      />
                                    </span>
                                  </div>
                                ) : null
                              )
                            }
                          </Col>
                        </Row>
                      </li>
                    );
                  })
                  : ""}
              </ul>
              {
                checkPermissionForAddDepartments === "show" ? (
                  <button
                    className="c-primary f20 mt-3"
                    onClick={() => createDepartment()}
                  >
                    + Add a {departmentLabel}
                  </button>
                ) : (
                  checkPermissionForAddDepartments === "lock" ? (
                    <>
                      <button
                        className="c-gray user-offline-opacity2 c-gray f20 mt-3"
                      >
                        + Add a {departmentLabel}
                      </button>
                      <IconButton
                        icon={<FaLock className="mb-3 f18 c-gray user-offline-opacity2" />}
                        content="Upgrade to get access"
                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                        tooltipPlacement="top"
                      />
                    </>
                  ) : null
                )
              }
            </Tab>
          ) : (
            checkPermissionForDepartment === "lock" ? (
              <Tab className={Styles.JobsTab}
                // eventKey="Departments"
                title={
                  <div className="d-inline-flex align-items-center">
                    <IconButton
                      icon={<div style={{ marginBottom: '10px' }}
                        className="user-offline-opacity2 c-gray f20 graphik-semibold">
                        <span>{departmentPluralLabel}</span>
                        <FaLock className="ms-2 mb-2" />
                      </div>}
                      content="Upgrade to get access"
                      customClass={`${Styles.cultureditbtn} lockGlobalBtn p-0 bg-transparent border-0`}
                      tooltipPlacement="top"
                    />
                  </div>
                }
              >
              </Tab>
            ) : null
          )}
      </Tabs>

      <CommonModal
        show={showDepartModal}
        setShow={(e) => setShowDepartModal(e)}
        Component={
          <DepartmentModalBody
            onHide={() => setShowDepartModal(false)}
            modalFor={modalFor}
            departmentId={selectedDepart}
          />
        }
      />
    </div>
  );
};

export default JobsAndDepartmentss;
