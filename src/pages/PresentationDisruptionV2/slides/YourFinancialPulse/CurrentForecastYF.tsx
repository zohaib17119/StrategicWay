import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const current = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/currentdayforecast.png"

const CurrentForecastYF = ({Variables, VisualExplanation}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryYF} ${Styles.CurrentForecastYF} `}>  
                <div className={Styles.topContainer}>
                    <div>
                       <img
                              fetchPriority="high"
                              style={{width: '90cqw', height: '33cqh'}}
                              decoding="async"
                              src={`https://quickchart.io/chart?width=800&height=200&c=${encodeURIComponent(
                                JSON.stringify(VisualExplanation)
                              )}`}
                            />
                        <h4 className="text-center"><TooltipCustom content={Variables?.MinCashThreshold} icon={<span>{Variables?.MinCashThreshold}</span>} /></h4>
                    </div>
                </div>
                <div className={Styles.midContainer}>
                     <div className={Styles.contentWrap}>
                        <h4>Today:</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.CashToday} icon={<span>{Variables?.CashToday}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h4>In 7 Days</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Cash7Day} icon={<span>{Variables?.Cash7Day}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h4>In 14 Days</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Cash14Day} icon={<span>{Variables?.Cash14Day}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h4>In 30 Days</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Cash30Day} icon={<span>{Variables?.Cash30Day}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.bottomContainer}>
                    <div className={Styles.contentWrap}>
                        <h4><TooltipCustom content={Variables?.CashAlert} icon={<span>{Variables?.CashAlert}</span>} /></h4>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default CurrentForecastYF;