import Styles from "./styles.module.scss"
const TranslatingStrategySM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM } ${Styles.TranslatingStrategySM} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>1</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Mood References:</h3>
                                    <ul>
                                        <li>{Variables?.Mood_References}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>2</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Design Cues:</h3>
                                    <ul>
                                        <li> {Variables?.Design_Cues}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>3</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Asset Reuse:</h3>
                                    <ul>
                                        <li> {Variables?.Asset_Reuse}</li>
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
export default TranslatingStrategySM;