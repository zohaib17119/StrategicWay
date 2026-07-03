import Styles from "./styles.module.scss"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/revenueb.png"
const cost = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cost.png"
const margin = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/margin.png"
const time = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/time.png"

const ProjectedFinancialFP = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.UnlockingSuccessSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--secondary)'}}>
                                <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                            </div>
                            <h3>Revenue Forecast: </h3>
                            <ul>
                                <li>{Variables?.RevenueForecast}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'#1e70a0'}}>
                                <img fetchPriority="high" decoding="async"src={cost} alt="cost" />
                            </div>
                            <h3>Cost Forecast: </h3>
                            <ul>
                                <li>{Variables?.CostProjection}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--primary)'}}>
                                <img fetchPriority="high" decoding="async"src={margin} alt="margin" />
                            </div>
                            <h3>Margin Outlook: </h3>
                            <ul>
                                <li>{Variables?.MarginEstimates}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--black)'}}>
                                <img fetchPriority="high" decoding="async"src={time} alt="time" />
                            </div>
                            <h3>Time to Breakeven: </h3>
                            <ul>
                                <li>{Variables?.BreakevenTimeline}</li>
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
export default ProjectedFinancialFP;