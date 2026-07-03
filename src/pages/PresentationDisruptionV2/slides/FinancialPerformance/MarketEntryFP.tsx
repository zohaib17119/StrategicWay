import Styles from "./styles.module.scss"
const MarketEntryFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.MarketEntryFP} ${Styles.AppendixAndReferenceCM } ${Styles.ROIMethodologiesFP} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox} style={{marginLeft:'6cqw'}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Phase 1</h3>
                                    <ul>
                                        <li>{Variables?.Phase1Details}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{marginLeft:'10cqw'}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3 className={Styles.second}>Phase 2:</h3>
                                    <ul>
                                        <li> {Variables?.Phase2Details}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{marginLeft:'14cqw'}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3 className={Styles.third}>Phase 3:</h3>
                                    <ul>
                                        <li> {Variables?.Phase3Details}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{marginLeft:'18cqw'}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3 className={Styles.four}>Phase 4:</h3>
                                    <ul>
                                        <li> {Variables?.Phase4Details}</li>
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
export default MarketEntryFP;