import Styles from "./styles.module.scss"
const credit = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/credit.png'
const CreditCompletionGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CreditCompletionGS}`}>
                <div className={Styles.mainChild}>
                    <div className={Styles.mainChildLeft}>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Total Credits Earned</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Total_Credits_Earned}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Required</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Required_Credits}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Core Credits</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer}  >
                                    <ul >
                                        <li>{Variables?.Core_Credits}</li>
                                    </ul>
                                </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Major Credits</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer}  >
                                    <ul >
                                        <li>{Variables?.Major_Credits}</li>
                                    </ul>
                                </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Electives</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer}  >
                                    <ul >
                                        <li>{Variables?.Elective_Credits}</li>
                                    </ul>
                                </div>
                        </div>
                    </div>
                    <div className={Styles.mainChildRight}>
                        <img fetchPriority="high" decoding="async"src={credit} alt="credit" />
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default CreditCompletionGS;