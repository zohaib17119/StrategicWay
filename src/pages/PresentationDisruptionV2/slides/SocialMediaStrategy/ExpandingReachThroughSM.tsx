import Styles from "./styles.module.scss"
const ExpandingReachThroughSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM } ${Styles.ExpandingReachThroughSM} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>Creator Tiers:</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Creator_Tiers}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{borderColor:'#1e70a0'}}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'#1e70a0'}}>
                                    <h3>Content Guidelines</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul style={{color:'#1e70a0'}}>
                                        <li> {Variables?.Content_Guidelines}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{borderColor:'var(--primary)'}}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--primary)'}}>
                                    <h3>Integration Plan</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul style={{color:'var(--primary)'}}>
                                        <li> {Variables?.Integration_Plan}</li>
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
export default ExpandingReachThroughSM;