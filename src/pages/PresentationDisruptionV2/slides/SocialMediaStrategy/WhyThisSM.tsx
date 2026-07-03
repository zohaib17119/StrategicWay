import Styles from "./styles.module.scss"
const summary = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/summary.png"
const strategy = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strategy.png"
const WhyThisSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhyThisSM} ${Styles.PhasedTransformation}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxpadding} ${Styles.triangleShap}`} style={{ backgroundColor: '#efefef' }}>
                        <div className={`${Styles.personWalkborder} `}>
                            <img fetchPriority="high" decoding="async"src={strategy} alt="strategy" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3  className={Styles.ChildBoxTitle}>Summary of Trends</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul >
                                <li>{Variables?.Summary_Of_Trends}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxSecond} ${Styles.ChildBoxpadding} ${Styles.triangleShap}`} style={{ backgroundColor: '#f2f2f2' }}>
                        <div className={`${Styles.personWalkborder}`}>
                            <img fetchPriority="high" decoding="async"src={summary} alt="summary" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'#1e70a0'}} className={Styles.ChildBoxTitle}>Strategic Opportunity</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li>{Variables?.Strategic_Opportunity}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxSecond} ${Styles.ChildBoxpadding} `} style={{ backgroundColor: '#fafafa' }}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--primary)'}} className={Styles.ChildBoxTitle}>Business Relevance</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li>{Variables?.Business_Relevance}</li>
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
export default WhyThisSM;