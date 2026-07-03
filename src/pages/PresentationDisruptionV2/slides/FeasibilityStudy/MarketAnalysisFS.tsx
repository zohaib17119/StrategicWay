import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const MarketAnalysisFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Market Size</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Market_Size}
                                        icon={<span>{Variables?.Market_Size}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Growth Rate</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Market_Growth}
                                        icon={<span>{Variables?.Market_Growth}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Competitors</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Competitive_Landscape}
                                        icon={<span>{Variables?.Competitive_Landscape}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Demand Drivers</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Customer_Demand}
                                        icon={<span>{Variables?.Customer_Demand}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#808080' }}>
                            <h3 className={Styles.ChildBoxTitle}>Market Positioning</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Positioning_Opportunities}
                                        icon={<span>{Variables?.Positioning_Opportunities}</span>}
                                    />
                                </li>
                            </ul>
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
export default MarketAnalysisFS;