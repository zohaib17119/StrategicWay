import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/riska.png"
const cash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/riskb.png"
const riskc = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/riskc.png"

const MarketEntryRisksME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EngagementbySE} `}>
                <div className={Styles.ChildBoxWrap} style={{width:'100%'}}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                            <h3>Risk 1</h3>
                            <h4><TooltipCustom content={Variables?.Risk_1} icon={<span>{Variables?.Risk_1}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cash} alt="cash" />
                            <h3>Risk 2</h3>
                            <h4><TooltipCustom content={Variables?.Risk_2} icon={<span>{Variables?.Risk_2}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={riskc} alt="riskc" />
                            <h3>Risk 3</h3>
                            <h4><TooltipCustom content={Variables?.Risk_3} icon={<span>{Variables?.Risk_3}</span>} /></h4>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper} style={{marginTop:'3cqw'}}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Mitigation Action:</h3>
                            <h4 className={Styles.ChildBoxTitle}><TooltipCustom content={Variables?.Mitigation_Action} icon={<span>{Variables?.Mitigation_Action}</span>} /></h4>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default MarketEntryRisksME;