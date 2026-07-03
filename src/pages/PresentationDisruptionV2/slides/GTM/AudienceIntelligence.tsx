import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const AudienceIntelligence = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.audienceIntelligence} ${Styles.salesStrategy}`}>
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.chart}>
                        <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=500&height=500&c=${JSON.stringify(VisualExplanation)}`} alt="value Proposition" />
                    </div>
                    <div className={Styles.chartText}>
                        <div className={Styles.audienceContent}>
                            <h3>Audience personas by behavior</h3>
                            <p><TooltipCustom content={Variables?.Audience_Segments} icon={<span>{Variables?.Audience_Segments}</span>} /></p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Audience personas by behavior</h3>
                            <p><TooltipCustom content={Variables?.Audience_Interests} icon={<span>{Variables?.Audience_Interests}</span>} /></p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Audience personas by behavior</h3>
                            <p><TooltipCustom content={Variables?.Income_Education_Profile} icon={<span>{Variables?.Income_Education_Profile}</span>} /></p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Audience personas by behavior</h3>
                            <p><TooltipCustom content={Variables?.Conversion_Motivators} icon={<span>{Variables?.Conversion_Motivators}</span>} /></p>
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

export default AudienceIntelligence;