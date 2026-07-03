import Styles from "./styles.module.scss"
const crawlborder = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/crawlborder.png"
const walkborder = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/walkborder.png"
const ImmediateActionsAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PhasedTransformation} ${Styles.MilestonesThatSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxpadding} ${Styles.triangleShap}`} style={{ backgroundColor: 'var(--primary)' }}>
                        <div className={`${Styles.personWalkborder} `}>
                            <img src={crawlborder} alt="crawlborder" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>High-Intent Keyword Targeting</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.LaunchKeywords}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxSecond} ${Styles.ChildBoxpadding} ${Styles.triangleShap}`} style={{ backgroundColor: '#1e70a0' }}>
                        <div className={`${Styles.personWalkborder}`}>
                            <img src={walkborder} alt="walkborder" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>FAQ Snippet Optimization</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.FAQActions}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree} ${Styles.ChildBoxpadding} `} style={{ backgroundColor: 'var(--secondary)' }}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Authority Content Refreshes</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.RefreshTargets}</li>
                            </ul>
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
export default ImmediateActionsAI;