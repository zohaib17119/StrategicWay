import Styles from "./styles.module.scss"
const insight = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/insight.png"
const strategy = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strategy.png"
const reputation = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/reputation.png"

const CoreInsightsCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.MarketingStrategy} ${Styles.StrengtheningFinancialSB} ${Styles.CoreInsightsCM} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white"}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={insight} alt="insght" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Insight: <span className="graphik-reg">{Variables?.Insight}</span> </h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white"}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={strategy} alt="strategy" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:"#1e70a0"}}>Strategy: <span className="graphik-reg">{Variables?.Strategy}</span> </h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white"}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={reputation} alt="reputation" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:"var(--primary)"}} >Execution: <span className="graphik-reg">{Variables?.Execution}</span> </h3>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxFull}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Takeaway Statement: <span className="graphik-reg">{Variables?.Takeaway_Statement}</span> </h3>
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
export default CoreInsightsCM;