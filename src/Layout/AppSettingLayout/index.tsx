import { Suspense } from "react";
import { Row, Col } from 'react-bootstrap'
import Styles from "./styles.module.scss";
import { Outlet, useLocation } from "react-router-dom";
import SidebarSetting from "../../pages/AccountSetting/SidebarSetting";
import { HiOutlineChevronLeft } from "react-icons/hi";
import InnerLoader from "src/components/InnerLoader";
import { useNavigate } from "react-router-dom";
import Heading from "src/components/common/Heading";
import { domainConfig } from "src/hooks/useDomainConfig";

const AppSettingLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigateBack = () => {
    const currentPath = window.location.pathname;
    const basePath = "/setting";
    if (currentPath.startsWith(`${basePath}/`)) {
      navigate(`${basePath}`);
    } else {
      window.history.back();
    }
  }

  return (
    <>
      <div className={Styles.SettingLayoutMainWrapper}>
        <div className={`${Styles.SettingLayoutMain} ${Styles.settingMainContent}`}>
          <div className={Styles.SettingLayoutHeaderMain}>
            <Row className="p-0 m-0 mt-1">
              <Col xs={12}>
                <div className="d-flex align-items-end gap-2">
                  <div className="f24 cursor-pointer" onClick={navigateBack}>
                    <HiOutlineChevronLeft />
                  </div>
                  <div className="f20">
                    {domainConfig?.brandName ?? "stretegic"}
                  </div>
                </div>
                {location?.pathname === '/setting/manage-business' ?
                  <Heading label="Onboarding" variant="heading1" customClasses="graphik-medium my-2" />
                  :
                  <Heading label="Settings" variant="heading1" customClasses="graphik-medium my-2" />
                }
              </Col>
            </Row>
          </div>

          <div>
            {location?.pathname === '/setting/manage-business' ?
              <Row className="p-0 m-0 mt-1" >
                <Col md={12}>
                  <Suspense fallback={<InnerLoader />}>
                    <Outlet></Outlet>
                  </Suspense>
                </Col>
              </Row>
              :
              <Row className="p-0 m-0 mt-1">
                <Col md={12} lg={4} xl={3}>
                  <SidebarSetting />
                </Col>
                <Col md={12} lg={8} xl={9}>
                  <Suspense fallback={<InnerLoader />}>
                    <Outlet></Outlet>
                  </Suspense>
                </Col>
              </Row>
            }
          </div>
        </div>
      </div>
    </>
  );
};

export default AppSettingLayout;
