import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const DecisionMakingFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.DecisionMakingTable} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxLeftSpace}`} style={{ borderColor: 'var(--primary)' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle} style={{ color: 'var(--primary)' }}>Strategic Priorities</h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Strategic_Priorities}
                                    icon={<span>{Variables?.Strategic_Priorities}</span>}
                                />
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxLeftSpace}`} style={{ borderColor: '#1e70a0' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle} style={{ color: '#1e70a0' }}>Weightings</h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Weighting_Factors}
                                    icon={<span>{Variables?.Weighting_Factors}</span>}
                                />
                            </h4>
                        </div>

                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--secondary)' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle} style={{ color: 'var(--secondary)' }}>Total Scores</h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Composite_Scores}
                                    icon={<span>{Variables?.Composite_Scores}</span>}
                                />
                            </h4>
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
export default DecisionMakingFS;