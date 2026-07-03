import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const EmpoweringTeamsSB = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Insight: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Insight} icon={<span>{Variables?.Insight}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Strategy: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Strategy} icon={<span>{Variables?.Strategy}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Execution: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Execution} icon={<span>{Variables?.Execution}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Summary: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Summary} icon={<span>{Variables?.Summary}</span>} /></li>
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
export default EmpoweringTeamsSB;