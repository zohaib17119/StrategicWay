import Styles from "./styles.module.scss"
const comepany = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/companyname.png"
const founded = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/founded.png"
const headquarters = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/headquarters.png"

const TargetCompanyDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CapitalizationLeverageDD} ${Styles.CoreInvestmentDD} ${Styles.CustomerCohortsDD} ${Styles.TargetCompanyDD}  ${Styles.RevenueModelDD}  ${Styles.IndustryAndMarketDD}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildList}>
                        <div className={Styles.imageBox}>
                            <div className={Styles.ChildBoxImg}>
                                <img src={comepany} alt="comepany" />
                            </div>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h5 className={Styles.ChildBoxTitle}>Company Name: </h5>
                                <ul>
                                    <li>{Variables?.Capital_Mix}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.imageBox}>
                            <div className={Styles.ChildBoxImg}>
                                <img src={founded} alt="founded"  />
                            </div>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h5 className={Styles.ChildBoxTitle}>Founded: </h5>
                                <ul>
                                    <li>{Variables?.Capital_Mix}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.imageBox}>
                            <div className={Styles.ChildBoxImg}>
                                <img src={headquarters} alt="headquarters"  />
                            </div>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h5 className={Styles.ChildBoxTitle}>Headquarters: </h5>
                                <ul>
                                    <li>{Variables?.Capital_Mix}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Core Offering</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Product_or_Service}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`flex-row ${Styles.ChildBoxWrap}`}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{backgroundColor:'var(--dark-primary)'}} className={Styles.ChildBoxTitle}>Revenue (Latest)</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Latest_Reported_Revenue}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{backgroundColor:'var(--primary)'}} className={Styles.ChildBoxTitle}>Employees</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.FTE_Count}</li>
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
export default TargetCompanyDD;