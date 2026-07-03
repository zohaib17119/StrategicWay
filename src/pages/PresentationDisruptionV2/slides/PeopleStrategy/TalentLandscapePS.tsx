import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const TalentLandscapePS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li><b>Performance distribution trends:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.PerformanceDistribution} icon={<span>{Variables?.PerformanceDistribution}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Succession readiness levels:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.SuccessionMetrics} icon={<span>{Variables?.SuccessionMetrics}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Role risk summary:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.CriticalRoleStability} icon={<span>{Variables?.CriticalRoleStability}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Strategic skills gap:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.SkillsGapSummary} icon={<span>{Variables?.SkillsGapSummary}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Talent market competitiveness:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.MarketPosition} icon={<span>{Variables?.MarketPosition}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Labor trends:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.LaborMarketTrends} icon={<span>{Variables?.LaborMarketTrends}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Industry challenges:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.IndustryTalentChallenges} icon={<span>{Variables?.IndustryTalentChallenges}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Future of work impact: </b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.FutureOfWorkFactors} icon={<span>{Variables?.FutureOfWorkFactors}</span>} /></li>
                        </ul>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TalentLandscapePS;