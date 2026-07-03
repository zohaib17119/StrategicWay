import Styles from "./styles.module.scss"
const crawl = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/crawl.png"
const walk = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/walk.png"
const run = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/run.png"
const crawlborder = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/crawlborder.png"
const walkborder = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/walkborder.png"
const PhasedTransformation = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PhasedTransformation}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxpadding} ${Styles.triangleShap}`} style={{ backgroundColor: 'var(--primary)' }}>
                        <div className={`${Styles.personWalk} ${Styles.crawl}`}>
                            <img fetchPriority="high" decoding="async"src={crawl} alt="crawl" />
                        </div>
                        <div className={`${Styles.personWalkborder} `}>
                            <img fetchPriority="high" decoding="async"src={crawlborder} alt="crawlborder" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Crawl Phase</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.CrawlPhaseMilestones}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxSecond} ${Styles.ChildBoxpadding} ${Styles.triangleShap}`} style={{ backgroundColor: '#1e70a0' }}>
                        <div className={`${Styles.personWalk} ${Styles.walk}`}>
                            <img fetchPriority="high" decoding="async"src={walk} alt="walk" />
                        </div>
                        <div className={`${Styles.personWalkborder}`}>
                            <img fetchPriority="high" decoding="async"src={walkborder} alt="walkborder" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Walk Phase</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.WalkPhaseMilestones}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxSecond} ${Styles.ChildBoxpadding} `} style={{ backgroundColor: 'var(--secondary)' }}>
                        <div className={`${Styles.personWalk} ${Styles.run}`}>
                            <img fetchPriority="high" decoding="async"src={run} alt="run" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Run Phase</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.RunPhaseMilestones}</li>
                            </ul>
                        </div>

                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Timeline: <span>{Variables?.TimelineStructure}</span></h3>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Accountable Leaders: <span>{Variables?.PhaseOwners}</span></h3>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default PhasedTransformation;