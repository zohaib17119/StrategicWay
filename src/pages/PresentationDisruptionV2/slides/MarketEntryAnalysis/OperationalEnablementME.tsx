import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom";

// Operational Enablement for Market Entry
// Fix: wrapperlist content was flowing beyond bottom line - add max-height + scroll
const social = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/oprational.png";

const OperationalEnablementME = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
      </div>
      <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.WhereTheSocialSM} ${Styles.OperationalME_Wrapper}`}>
        <div className={Styles.wrapper}>
          <div className={Styles.social}>
            <img fetchPriority="high" decoding="async" style={{ width: '85cqw' }} src={social} alt="operational" />
          </div>
        </div>
        <div className={`${Styles.wrapperlist} ${Styles.OperationalME_List}`}>
          <div className={Styles.wrapperPoints}>
            <div>
              <ul>
                <li>
                  <b>Ops Milestone 1: </b>
                  <ul>
                    <li><TooltipCustom content={Variables?.Ops_Milestone_1} icon={<span>{Variables?.Ops_Milestone_1}</span>} /></li>
                  </ul>
                </li>
              </ul>
            </div>
            <div>
              <ul>
                <li>
                  <b>Ops Milestone 2: </b>
                  <ul>
                    <li><TooltipCustom content={Variables?.Ops_Milestone_2} icon={<span>{Variables?.Ops_Milestone_2}</span>} /></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
          <div className={Styles.wrapperPoints}>
            <div>
              <ul>
                <li>
                  <b>Ops Risk: </b>
                  <ul>
                    <li><TooltipCustom content={Variables?.Ops_Risk} icon={<span>{Variables?.Ops_Risk}</span>} /></li>
                  </ul>
                </li>
              </ul>
            </div>
            <div>
              <ul>
                <li>
                  <b>Readiness Tracker: </b>
                  <ul>
                    <li><TooltipCustom content={Variables?.Readiness_Tracker} icon={<span>{Variables?.Readiness_Tracker}</span>} /></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className={Styles.BottomContainer}>
        <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
      </div>
    </div>
  );
};

export default OperationalEnablementME;
