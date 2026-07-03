import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const currentenps = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/currentenps.png"
const ENPSandEngagementPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.StrategicRecommendations} ${Styles.ENPSandEngagement} ${Styles.MarketingStrategy}`}>
                <h3>Current eNPS: {Variables?.eNPS_Score}</h3>
                <div className={`${Styles.ChildBoxWrap}`}>
                    <div className={Styles.ChildBoximg}>
                        <img src={currentenps} alt="currentenps" />
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.PromoterPct} icon={<span>Promoters: {Variables?.PromoterPct}</span>} /></li>
                                <li><TooltipCustom content={Variables?.PassivePct} icon={<span>Passives: {Variables?.PassivePct}</span>} /></li>
                                <li><TooltipCustom content={Variables?.DetractorPct} icon={<span>Detractors: {Variables?.DetractorPct}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapMain}`}>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white",padding:"2cqh"}}>
                    <h4 style={{padding:"3cqh",textAlign:"left"}}> Top 3 engagement barriers:</h4>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h4>1</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 >{Variables?.Barrier1} </h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'#1e70a0'}}>
                            <h4>2</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 >{Variables?.Barrier2} </h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'var(--secondary)'}}>
                            <h4>3</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 >{Variables?.Barrier3} </h3>
                        </div>
                    </div>
                </div>
                <div>
                    <h4><TooltipCustom content={Variables?.eNPS_TrendVsBenchmark} icon={<span>Trendline compared to benchmark: {Variables?.eNPS_TrendVsBenchmark}</span>} /></h4>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default ENPSandEngagementPS;