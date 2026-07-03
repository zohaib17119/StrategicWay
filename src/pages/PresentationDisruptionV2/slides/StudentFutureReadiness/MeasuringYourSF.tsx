import Styles from "./styles.module.scss"
const measuring = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/measuring-your.png"
const MeasuringYourSF = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MeasuringYourSF} ${Styles.SystemAndProcess} ${Styles.DayQuickSF} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--light-gray)',clipPath:'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 0% 50%)' }}>
                            <h3 className={Styles.ChildBoxTitle}>90-Day Metrics</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.NinetyDay_Metrics}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Year 1 Success: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Year1_Success}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Year 2 Success:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Year2_Success}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: '#a21609' }}>
                            <h3 className={Styles.ChildBoxTitle}>Graduation Success: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Graduation_Success}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)' }}>
                            <h3 className={Styles.ChildBoxTitle}>5-Year Success: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.FiveYear_Success}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: '#a21609' }}>
                            <h3 className={Styles.ChildBoxTitle}>10-Year Success: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.TenYear_Success}</h3>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapN}>
                    <div className={Styles.ChildBox} style={{borderColor:'var(--yellow)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 style={{color:'var(--yellow)'}}>Tracking Methods: </h4>
                            <ul className={`${Styles.globalScrollBar}`} style={{color:'var(--yellow)'}}>
                                <li>{Variables?.Tracking_Methods}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Historical Success Rates: </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li>{Variables?.Historical_Success_Rates}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapImg}>
                      <div className={Styles.ChildBoxImg}>
                        <h5>Success Metrics Progress by Milestone</h5>
                        <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=500&height=120&c=${JSON.stringify(VisualExplanation)}`} alt="measuring" />
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default MeasuringYourSF;