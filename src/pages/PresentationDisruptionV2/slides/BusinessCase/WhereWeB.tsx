import Styles from "./styles.module.scss"
const comp = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/comp.png"
const bench= "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/bench.png"
const strat= "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strat.png"

const WhereWeB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.LanguageThatSM} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"style={{width:'10cqw'}} src={comp} alt="comp" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Competitor Overview</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Key_Competitors}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"style={{width:'10cqw'}} src={bench} alt="bench" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Benchmarking Metrics</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Competitor_Performance}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"style={{width:'10cqw'}} src={strat} alt="strat" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Strategic Advantage</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Our_Differentiator}</li>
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
export default WhereWeB;