import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const location = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/location.png"
const demographic = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/demographic.png"
const interest = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/interest.png"
const behavior = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/behavior.png"
const connection = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/connection.png"

const MarketAnalysis = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainerAlternative1}>
                <div>
                    <div>
                        <ul className="mb-1">
                            <li><TooltipCustom content={Variables?.Market_Size} icon={<span>Market size and growth rate: {Variables?.Market_Size}</span>} /></li>
                        </ul>
                    </div>
                    <div>
                        <ul className="mb-1">
                            <li><TooltipCustom content={Variables?.Competitor_Overview} icon={<span>Competitive landscape: {Variables?.Competitor_Overview}</span>} /></li>
                        </ul>
                    </div>
                    <div>
                        <ul className="mb-1">
                            <li><TooltipCustom content={Variables?.Segment_Strategy} icon={<span>Segment prioritization rationale: {Variables?.Segment_Strategy}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.BulletContainerImages}>
                    <div className={Styles.BulletImages}>
                        <img fetchPriority="high" decoding="async"src={location} alt="location" />
                        <h3>location</h3>
                    </div>
                    <div className={Styles.BulletImages}>
                        <img fetchPriority="high" decoding="async"src={demographic} alt="demographic" />
                        <h3>demographic</h3>
                    </div>
                    <div className={Styles.BulletImages}>
                        <img fetchPriority="high" decoding="async"src={interest} alt="interest" />
                        <h3>interest</h3>
                    </div>
                    <div className={Styles.BulletImages}>
                        <img fetchPriority="high" decoding="async"src={behavior} alt="behavior" />
                        <h3>behavior</h3>
                    </div>
                    <div className={Styles.BulletImages}>
                        <img fetchPriority="high" decoding="async"src={connection} alt="connection" />
                        <h3>connection</h3>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default MarketAnalysis;