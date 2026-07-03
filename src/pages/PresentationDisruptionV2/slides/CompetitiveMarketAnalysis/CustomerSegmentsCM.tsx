import Styles from "./styles.module.scss";
const CustomerSegmentsCM = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CustomerSegmentsCM} ${Styles.ConclusionAndStrategic}`} >
        <div className={Styles.ChildBoxWrap}>
          <div className={Styles.ChildBox} style={{ borderColor: "var(--primary)" }} >
            <div className={Styles.ChildBoxBulletContainer}>
              <h3 className={Styles.ChildBoxTitle}>Segment A:</h3>
              <ul>
                <li>{Variables?.Segment_A}</li>
              </ul>
            </div>
          </div>
          <div className={Styles.ChildBox} style={{ borderColor: "#1e70a0",marginLeft:"17cqw" }}>
            <div className={Styles.ChildBoxBulletContainer}>
              <h3 className={Styles.ChildBoxTitle}>Segment B:</h3>
              <ul>
                <li>{Variables?.Segment_B}</li>
              </ul>
            </div>
          </div>
          <div className={Styles.ChildBox} style={{ borderColor: "var(--secondary)",marginLeft:"32cqw" }} >
            <div className={Styles.ChildBoxBulletContainer}>
              <h3 className={Styles.ChildBoxTitle}>Top Preference:</h3>
              <ul>
                <li>{Variables?.Top_Preference}</li>
              </ul>
            </div>
          </div>
          <div className={Styles.ChildBox} style={{ borderColor: "var(--secondary)",marginLeft:"49cqw" }} >
            <div className={Styles.ChildBoxBulletContainer}>
              <h3 className={Styles.ChildBoxTitle}>Behavior Shift:</h3>
              <ul>
                <li>{Variables?.Behavior_Shift}</li>
              </ul>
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
export default CustomerSegmentsCM;
