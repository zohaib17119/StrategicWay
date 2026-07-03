import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss"
import { Tab, Tabs } from 'react-bootstrap'


const SocialStrategyEngineLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div>
      <div className={Styles.MainHeading}>Social Strategy Engine</div>
      <Tabs
        defaultActiveKey={location.pathname.split("/")[2] ? location.pathname.split("/")[2] : "insight"}
        transition={false}
        activeKey={location.pathname.split("/")[2]}
        className="SocialStrategy-Navigation-Tab"
        onSelect={(key) => navigate(`/social-strategy-engine/${key}`)}
      >
        <Tab eventKey="insights" title="Insights" />
        <Tab eventKey="strategy" title="Strategy" />
        <Tab eventKey="execution" title="Execution" />
      </Tabs>
      <Outlet />
    </div >
  );
};

export default SocialStrategyEngineLayout;
