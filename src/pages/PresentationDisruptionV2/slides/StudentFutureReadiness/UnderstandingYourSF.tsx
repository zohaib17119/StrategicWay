import Styles from "./styles.module.scss"
const career = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/understandingyour.png"
const UnderstandingYourSF = ({ Variables, VisualExplanation }) => {
    if(VisualExplanation){
        console.log('visual..ep', VisualExplanation, `https://quickchart.io/chart?width=1000&height=200&c=${JSON.stringify(VisualExplanation)}`)
    }
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.UnderstandingYourSF} ${Styles.CareerSuccessSF} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.RetentionRiskSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=500&height=500&c=${JSON.stringify(VisualExplanation)}`} alt="career" />
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none',background:'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li><b>Analysis Scope: </b>{Variables?.Analysis_Scope}</li>
                                    <li><b>Social Percentage: </b>{Variables?.Social_Percentage}</li>
                                    <li><b>Social Strengths: </b>{Variables?.Social_Strengths}</li>
                                    <li><b>Social Roles: </b>{Variables?.Social_Roles}</li>
                                    <li><b>Investigative Percentage: </b>{Variables?.Investigative_Percentage}</li>
                                    <li><b>Investigative Value: </b>{Variables?.Investigative_Value}</li>
                                    <li><b>Investigative Differentiation: </b>{Variables?.Investigative_Differentiation}</li>
                                    <li><b>Conventional Percentage: </b>{Variables?.Conventional_Percentage}</li>
                                    <li><b>Conventional Benefit: </b>{Variables?.Conventional_Benefit}</li>
                                    <li><b>Income Alignment: </b>{Variables?.Income_Alignment}</li>
                                    <li><b>Independence Match: </b>{Variables?.Independence_Match}</li>
                                    <li><b>Stability Factor: </b>{Variables?.Stability_Factor}</li>
                                    <li><b>Optimal Work Style: </b>{Variables?.Optimal_Work_Style}</li>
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
export default UnderstandingYourSF;