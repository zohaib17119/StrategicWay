import Styles from "./styles.module.scss"
const hash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/hash.png"
const cfa = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cfa.png"
const cap = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cap.png"

const LanguageThatSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.LanguageThatSM} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={hash} alt="hash" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Hashtag Buckets</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Hashtag_Buckets}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{borderLeft:'0.1cqh solid var(--light-gray)',borderRight:'0.1cqh solid var(--light-gray)'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cfa} alt="cfa" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'#1e70a0'}}>CTA Frameworks</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.CTA_Frameworks}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cap} alt="cap" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Caption Templates</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Caption_Templates}</li>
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
export default LanguageThatSM;