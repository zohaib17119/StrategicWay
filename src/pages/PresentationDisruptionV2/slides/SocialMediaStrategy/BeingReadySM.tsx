import Styles from "./styles.module.scss"
const BeingReadySM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}  ${Styles.BeingReadySM}  ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div>
                        <div className={Styles.ChildBoxWrapleft}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4 className={Styles.topTitle}>Trigger Scenarios</h4>
                                <div className={Styles.ChildBox}>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <ul>
                                            <li>{Variables?.Trigger_Scenarios}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapleft}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4 className={Styles.topTitle}>Protocol Flow</h4>
                                <div className={Styles.ChildBox}>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <ul>
                                            <li>{Variables?.Protocol_Flow}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4>Content Toolkit</h4>
                                <ul>
                                    <li>{Variables?.Content_Toolkit}</li>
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
    )
}
export default BeingReadySM;