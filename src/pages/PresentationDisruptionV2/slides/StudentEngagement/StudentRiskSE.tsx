import Styles from "./styles.module.scss"
const StudentRiskSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PurposeAndVisionSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Risk Segment 1</h3>
                            <ul className="c-white">
                                <li>{Variables?.Risk_Segment_1}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor: '#1e70a0'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Risk Segment 2</h3>
                            <ul className="c-white">
                                <li>{Variables?.Risk_Segment_2}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Risk Criteria</h3>
                            <ul >
                                <li>{Variables?.Risk_Criteria}</li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Intervention Urgency</h3>
                            <ul >
                                <li>{Variables?.Intervention_Urgency}</li>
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
export default StudentRiskSE;