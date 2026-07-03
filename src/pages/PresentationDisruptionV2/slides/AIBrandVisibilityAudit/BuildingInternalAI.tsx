import Styles from "./styles.module.scss";
const tectinfra = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/buildinginternal.png";
const BuildingInternalAI = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainerInBoxes} ${Styles.BuildingInternalAI}`} >
        <div className={Styles.ChildBoxWrap}>
          <div className={Styles.leftSide} style={{backgroundImage:`url(${tectinfra})`}}>
            <div className={`${Styles.ChildBox} ${Styles.globalScrollBar}`}>
              <div className={Styles.ChildBoxBulletContainer}>
                <h3 className={Styles.ChildBoxTitle}>Departmental Integration Checkpoints:</h3>
                <ul>
                  <li>{Variables?.SkillsMap}  </li>
                </ul>
              </div>
            </div>
            <div className={`${Styles.ChildBox} ${Styles.globalScrollBar}`}>
              <div className={Styles.ChildBoxBulletContainer}>
                <h3 className={Styles.ChildBoxTitle}>Training & Enablement Plans:</h3>
                <ul>
                  <li>{Variables?.LearningPaths}</li>
                </ul>
              </div>
            </div>
            <div className={`${Styles.ChildBox} ${Styles.globalScrollBar}`}>
              <div className={Styles.ChildBoxBulletContainer}>
                <h3 className={Styles.ChildBoxTitle}>Core Skills by Role:</h3>
                <ul>
                  <li>{Variables?.IntegrationPoints}</li>
                </ul>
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
export default BuildingInternalAI;
