import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const MarketLandscapeSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.MarketLandscapeSB}`}>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapParent}`}>
                    <div className={Styles.mainImg}>
                        <img fetchPriority="high" decoding="async"src="https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/market.png" alt="market" />
                    </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Market Size</h3>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Market_Size} icon={<span>{Variables?.Market_Size}</span>} /></li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Competitive Insight</h3>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Competitive_Insight} icon={<span>{Variables?.Competitive_Insight}</span>} /></li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Customer Segment</h3>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Customer_Segment} icon={<span>{Variables?.Customer_Segment}</span>} /></li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Trend or Shift</h3>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Trend_or_Shift} icon={<span>{Variables?.Trend_or_Shift}</span>} /></li>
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
export default MarketLandscapeSB;