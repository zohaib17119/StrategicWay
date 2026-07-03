import Styles from "./styles.module.scss"
const HowThisB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM } ${Styles.TranslatingStrategySM} ${Styles.HowThisB} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.Left}>
                                    <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--secondary)'}}>
                                        <h3>1</h3>
                                    </div>
                                    <h4>Functional Impact</h4>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Departmental_Change_Summary}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.Left}>
                                    <div className={Styles.ChildBoxHeading} style={{backgroundColor:'#1e70a0'}}>
                                        <h3>2</h3>
                                    </div>
                                    <h4>Workflow Shift</h4>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li> {Variables?.New_Process_Overview}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.Left}>
                                    <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--primary)'}}>
                                        <h3>3</h3>
                                    </div>
                                    <h4>Training or Enablement</h4>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li> {Variables?.L_and_D_Or_Support_Plan}</li>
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
    )
}
export default HowThisB;