import Styles from "./styles.module.scss"
const career = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/career-success.png"
const CareerSuccessSF = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title} Career Success Plan Overview</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.CareerSuccessSF} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.RetentionRiskSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none',background:'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li><b>Primary Career Recommendation: </b>{Variables?.Primary_Career_Recommendation}</li>
                                    <li><b>Earning Potential: </b>{Variables?.Earning_Potential}</li>
                                    <li><b>Academic Strategy: </b>{Variables?.Academic_Strategy}</li>
                                    <li><b>Experience Strategy: </b>{Variables?.Experience_Strategy}</li>
                                    <li><b>Skills Priority: </b>{Variables?.Skills_Priority}</li>
                                    <li><b>Network Focus:</b>{Variables?.Network_Focus}</li>
                                    <li><b>Investment Required: </b>{Variables?.Investment_Required}</li>
                                    <li><b>Lifetime ROI:</b>{Variables?.Lifetime_ROI}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?c=${JSON.stringify(VisualExplanation)}`} alt="career" />
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default CareerSuccessSF;