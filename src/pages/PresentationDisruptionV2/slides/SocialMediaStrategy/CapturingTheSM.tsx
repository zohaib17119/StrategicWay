import Styles from "./styles.module.scss"
const cal = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cal.png"
const CapturingTheSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CapturingTheSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Seasonal Themes</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--secondary)'}}>
                                <li>{Variables?.Seasonal_Themes}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxImg}>
                        <img fetchPriority="high" decoding="async"src={cal} alt="cal" />
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Content Pacing</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li>{Variables?.Content_Pacing}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxImg}>
                        <img fetchPriority="high" decoding="async"src={cal} alt="cal" />
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Moment Matching</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li>{Variables?.Moment_Matching}</li>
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
export default CapturingTheSM;