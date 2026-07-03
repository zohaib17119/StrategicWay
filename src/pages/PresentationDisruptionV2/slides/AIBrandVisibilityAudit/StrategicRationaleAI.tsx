import Styles from "./styles.module.scss";
const tectinfra = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strategicrationale.png";
const StrategicRationaleAI = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainerInBoxes} ${Styles.BuildingInternalAI} ${Styles.StrategicRationaleAI}`} >
        <div className={Styles.ChildBoxWrap}>
          <div className={Styles.leftSide} style={{backgroundImage:`url(${tectinfra})`}}>
            <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne} ${Styles.globalScrollBar}`}>
              <div className={Styles.ChildBoxBulletContainer}>
                <ul >
                  <li style={{color:'var(--primary)'}}><b>Strategic Questions Driving the Audit: </b>
                    <ul >
                      <li style={{color:'var(--primary)'}}>{Variables?.BusinessRationale}</li>
                    </ul> 
                  </li>
                </ul>
              </div>
            </div>
            <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo} ${Styles.globalScrollBar}`}>
              <div className={Styles.ChildBoxBulletContainer}>
                <ul >
                  <li style={{color:'var(--dark-primary)'}}><b>Brand Growth Objectives:  </b>
                    <ul >
                      <li style={{color:'var(--dark-primary)'}}>{Variables?.GrowthGoals}</li>
                    </ul> 
                  </li>
                </ul>
              </div>
            </div>
            <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree} ${Styles.globalScrollBar}`}>
              <div className={Styles.ChildBoxBulletContainer}>
                <ul>
                  <li> <b>Business Motivation: </b>
                    <ul>
                      <li>{Variables?.CoreQuestions}</li>
                    </ul> 
                  </li>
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
export default StrategicRationaleAI;
