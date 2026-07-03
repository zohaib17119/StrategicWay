import Styles from "./styles.module.scss";
const tectinfra = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/techInfrastructure.png";
const TechInfrastructureAI = ({ Variables, VisualExplanation }) => {
  console.log("visual",VisualExplanation)
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.TechInfrastructureAI} ${Styles.DefiningTheRightSM} ${Styles.ConclusionAndStrategic}`} >
        <div className={Styles.ChildBoxWrap}>
          <div className={Styles.leftSide} style={{overflowY:"auto"}}>
            <div className={Styles.ChildBox} style={{ borderColor: "var(--secondary)" }} >
              <div className={Styles.ChildBoxBulletContainer}>
                <h3 className={Styles.ChildBoxTitle}>Reporting Dashboards</h3>
                <ul>
                  <li>{Variables?.Tools}</li>
                </ul>
              </div>
            </div>
            <div className={Styles.ChildBox} style={{ borderColor: "#1e70a0" }}>
              <div className={Styles.ChildBoxBulletContainer}>
                <h3 style={{ color: "#1e70a0" }} className={Styles.ChildBoxTitle} >Integration Requirements </h3>
                <ul>
                  <li>{Variables?.SystemHooks}</li>
                </ul>
              </div>
            </div>
            <div className={Styles.ChildBox} style={{ borderColor: "var(--primary)" }} >
              <div className={Styles.ChildBoxBulletContainer}>
                <h3 style={{ color: "var(--primary)" }} className={Styles.ChildBoxTitle} > Recommended Tooling Suite </h3>
                <ul>
                  <li>{Variables?.VisibilityMetrics}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className={Styles.rightSide}>
            <h4>AI Mentions Over Time</h4>
            {/* <img src={tectinfra} alt="tectinfra" /> */}
                <img
                    fetchPriority="high"
                    decoding="async"
                    src={`https://quickchart.io/chart?width=420&height=270&c=${encodeURIComponent(
                    JSON.stringify(VisualExplanation)
                    )}`}
                    />
          </div>
        </div>
      </div>
      <div className={Styles.BottomContainer}>
        <h4>{Variables?.Client_Name}</h4>
      </div>
    </div>
  );
};
export default TechInfrastructureAI;
