import Styles from "./styles.module.scss"
const program = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/program.png'
const ProgramParticipationSE = ({ Variables, VisualExplanation }) => {
    let graph = JSON.stringify(VisualExplanation)
    console.log('graph...', graph)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ProgramParticipationSE}`}>
                <div className={Styles.mainChild}>
                    <div className={Styles.mainChildLeft}>
                        <img fetchPriority="high" decoding="async"src={'https://quickchart.io/chart?c=' + encodeURIComponent(JSON.stringify(VisualExplanation))} alt="program" />
                    </div>
                    <div className={Styles.mainChildRight}>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Top Performing Program</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Top_Performing_Program}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Low Performing Program</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Low_Performing_Program}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Engagement Rate Delta</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Engagement_Rate_Delta}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Participation Trend</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Participation_Trend}</li>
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
export default ProgramParticipationSE;