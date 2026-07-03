import Styles from "./styles.module.scss"
const EngagementEnablementSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PurposeAndVisionSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--secondary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Enablement Action 1</h3>
                            <ul className="c-white">
                                <li>{Variables?.Enablement_Action_1}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor: 'var(--secondary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Enablement Action 2</h3>
                            <ul className="c-white">
                                <li>{Variables?.Enablement_Action_2}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Measurement Plan</h3>
                            <ul >
                                <li>{Variables?.Measurement_Plan}</li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Accountability Mechanism</h3>
                            <ul >
                                <li>{Variables?.Accountability_Mechanism}</li>
                            </ul>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default EngagementEnablementSE;