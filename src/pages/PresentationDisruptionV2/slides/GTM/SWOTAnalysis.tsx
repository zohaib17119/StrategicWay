import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Strength = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strength.png"
const Weakness = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/weakness.png"
const Oppurtunities = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/oppurtunines.png"
const Threat = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/threat.png"

const SWOTAnalysis = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SWOTAnalysis} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={Strength} alt="Strength" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Strengths</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Strengths} icon={<span>{Variables?.Strengths}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={Weakness} alt="Weakness" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Weaknesses</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Weaknesses} icon={<span>{Variables?.Weaknesses}</span>} /></li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={Oppurtunities} alt="Oppurtunities" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Opportunities</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Opportunities} icon={<span>{Variables?.Opportunities}</span>} /></li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={Threat} alt="Threat" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Threats</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Threats} icon={<span>{Variables?.Threats}</span>} /></li>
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
export default SWOTAnalysis;