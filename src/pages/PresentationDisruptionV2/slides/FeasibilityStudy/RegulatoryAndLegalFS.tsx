import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const legal = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/legal.png"
const regulatory = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/regulatory.png"
const licensing = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/licensing.png"
const policy = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/policy.png"

const RegulatoryAndLegalFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={legal} alt="legal" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Legal Structure</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.Legal_Structure} icon={<span>{Variables?.Legal_Structure}</span>} />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={regulatory} alt="regulatory" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Regulatory Issues</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.Regulatory_Barriers} icon={<span>{Variables?.Regulatory_Barriers}</span>} />
                                </li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={licensing} alt="licensing" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Licensing Needs</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.Permits_Licenses} icon={<span>{Variables?.Permits_Licenses}</span>} />
                                </li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={policy} alt="policy" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Policy Considerations</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.Policy_Impacts} icon={<span>{Variables?.Policy_Impacts}</span>} />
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
export default RegulatoryAndLegalFS;