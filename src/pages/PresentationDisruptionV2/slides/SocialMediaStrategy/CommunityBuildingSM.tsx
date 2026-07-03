import Styles from "./styles.module.scss";
const visual = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/visual.png";
const caption = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/caption.png";
const best = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/best.png";
const CommunityBuildingSM = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}  ${Styles.BringingTheBrandSM}  ${Styles.RiskAssessment}`} >
        <div className={Styles.ChildWrap}>
            <div className={Styles.ChildBox}>
                <div className={Styles.ChildBoxHeading}>
                  <img fetchPriority="high" decoding="async"src={visual} alt="visual" />
                  <h3>Visual Style</h3>
                </div>
                <h4>{Variables?.Visual_Style}</h4>
            </div>
            <div className={Styles.ChildBox}>
                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'#1e70a0'}}>
                  <img fetchPriority="high" decoding="async"src={caption} alt="caption" />
                  <h3>Caption Approach</h3>
                </div>
                <h4>{Variables?.Caption_Approach}</h4>
            </div>
            <div className={Styles.ChildBox}>
                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--primary)'}}>
                  <img fetchPriority="high" decoding="async"src={best} alt="best" />
                  <h3>Performance Best Practices</h3>
                </div>
                <h4>{Variables?.Performance_Best_Practices}</h4>
            </div>
          </div>
        <div className={`${Styles.ChildBoxWrap}`}>
          <div className={`${Styles.ChildBoxWrapleft} ${Styles.globalScrollBar}`}>
            <div className={Styles.ChildBoxBulletContainer}>
              <h4 className={Styles.topTitle}>Strategy Summary:</h4>
              <div className={Styles.ChildBoxBulletContainer}>
                    <div className={Styles.ChildBoxList}>
                        <ul>
                            <li> Goal:
                                <ul>
                                  <li> {Variables?.Goal}</li>
                                </ul>
                            </li>
                            <li> Objectives:
                                <ul>
                                  <li> {Variables?.Objectives}</li>
                                </ul>
                            </li>
                            <li> Audiences:
                                <ul>
                                  <li> {Variables?.Audiences}</li>
                                </ul>
                            </li>
                            <li> Measurement:
                                <ul>
                                  <li> {Variables?.Measurement}</li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                    <div className={Styles.ChildBoxList}>
                        <ul>
                            <li> Cadence:
                                <ul>
                                <li> {Variables?.Cadence}</li>
                                </ul>
                            </li>
                            <li> Signature Series:
                                <ul>
                                <li> {Variables?.Signature_Series}</li>
                                </ul>
                            </li>
                        </ul>
                    </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={Styles.BottomContainer}>
        <h4>{Variables?.Client_Name}</h4>
      </div>
    </div>
  );
};
export default CommunityBuildingSM;
