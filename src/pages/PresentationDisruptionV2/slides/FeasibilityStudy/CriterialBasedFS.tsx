import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const CriterialBasedFS = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicTalent} ${Styles.CriterialBased}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Criterion</h4>
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Assessment_Criteria}
                                        icon={<span>{Variables?.Assessment_Criteria}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Description</h4>
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Criteria_Descriptions}
                                        icon={<span>{Variables?.Criteria_Descriptions}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:"var(--secondary)",color:"white"}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 style={{textAlign:"center"}}>Option A Score</h4>
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.OptionA_Score}
                                        icon={<span>{Variables?.OptionA_Score}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:"var(--primary)",color:"white"}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 style={{textAlign:"center"}}>Option B Score</h4>
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.OptionB_Score}
                                        icon={<span>{Variables?.OptionB_Score}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:"#1e70a0",color:"white"}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 style={{textAlign:"center"}}>Option C Score</h4>
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.OptionC_Score}
                                        icon={<span>{Variables?.OptionC_Score}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}
export default CriterialBasedFS;