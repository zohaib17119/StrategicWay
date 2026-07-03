import { Variable } from "survey-core";
import Styles from "./styles.module.scss"
const CompetitiveIntelligenceAI = ({ Variables }) => {
    console.log("no generate data", Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicTalent}`}>
                <div className={`${Styles.ChildBoxWrap} gap-0 m-0`}>
                    <div className={`${Styles.ChildBox} rounded-0 border-top-0 border-start-0 justify-content-center align-items-center`}>
                        <div className={Styles.imagebox}>
                            <h3>Competitor Visibility Benchmarking</h3>
                             <h4>{Variables?.Focus1}</h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} rounded-0 border-top-0 border-start-0 border-end-0  justify-content-center align-items-center`}>
                        <div className={Styles.imagebox}>
                            <h3>Competitive Keyword & Traffic Trends</h3>
                             <h4>{Variables?.Focus1}</h4>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} gap-0`}>
                    <div className={`${Styles.ChildBox} rounded-0 border-top-0 border-start-0 border-bottom-0  justify-content-center align-items-center`}>
                        <div className={Styles.imagebox}>
                            <h3>AI Share of Voice vs. Share of Search</h3>
                             <h4>{Variables?.Focus1}</h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} rounded-0 border-0 justify-content-center align-items-center`}>
                        <div className={Styles.imagebox}>
                            <h3>Content Gaps & Leadership Leverage Points</h3>
                             <h4>{Variables?.Focus1}</h4>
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
export default CompetitiveIntelligenceAI;