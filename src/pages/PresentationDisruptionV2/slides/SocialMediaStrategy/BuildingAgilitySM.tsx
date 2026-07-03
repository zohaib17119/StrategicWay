import Styles from "./styles.module.scss"
const monitor = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/monitor.png"
const adapt = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/adapt.png"
const own = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/own.png"

const BuildingAgilitySM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.LanguageThatSM} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"style={{width:'10cqw'}} src={monitor} alt="monitor" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>What We Monitor</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.What_We_Monitor}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"style={{width:'10cqw'}} src={adapt} alt="adapt" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'#1e70a0'}}>What We Adapt</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.What_We_Adapt}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"style={{width:'10cqw'}} src={own} alt="own" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Who Owns It</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Who_Owns_It}</li>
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
export default BuildingAgilitySM;