import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const MarketAndIndustry = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.MarketAndIndustry} ${Styles.MarketingStrategy} ${Styles.KeyDecisions}`}>
                <div style={{height:"15cqh",width:"100%"}}>
                    <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=1000&height=200&c=${JSON.stringify(VisualExplanation)}`}/>
                </div>
               <div className="d-flex gap-4">
                    <div className={Styles.halfBox}>
                         <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.boxParent}>
                                <div className={Styles.ChildBox}>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <h3>Average time on site</h3>
                                        <p><TooltipCustom content={Variables?.Avg_Engagement_Time} icon={<span>{Variables?.Avg_Engagement_Time}</span>} /></p>
                                    </div>
                                </div>
                            </div>
                            <div className={Styles.boxParent}>
                                <div className={Styles.ChildBox} >
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <h3>Bounce rate trend</h3>
                                        <p><TooltipCustom content={Variables?.Bounce_Rate_Trend} icon={<span>{Variables?.Bounce_Rate_Trend}</span>} /></p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.halfBox}>
                         <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.boxParent}>
                                <div className={Styles.ChildBox}>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <h3>Share of market vs. TAM</h3>
                                        <p><TooltipCustom content={Variables?.Current_Share_Of_Market} icon={<span>{Variables?.Current_Share_Of_Market}</span>} /></p>
                                    </div>
                                </div>
                            </div>
                            <div className={Styles.boxParent}>
                                <div className={Styles.ChildBox} >
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <h3>Strategic whitespace areas</h3>
                                        <p><TooltipCustom content={Variables?.Whitespace_Opportunities} icon={<span>{Variables?.Whitespace_Opportunities}</span>} /></p>
                                    </div>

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
export default MarketAndIndustry;