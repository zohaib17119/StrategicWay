import Styles from "./styles.module.scss"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/topcustomer.png"
const cost = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/customerchurn.png"
const margin = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/newlogo.png"
const time = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/riskrating.png"

const CustomerBaseDD = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.UnlockingSuccessSB} ${Styles.CustomerBaseDD} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--secondary)'}}>
                                <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                            </div>
                            <h3>Top 3 Customer % </h3>
                            <ul>
                                <li>{Variables?.Revenue_Share}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'#1e70a0'}}>
                                <img fetchPriority="high" decoding="async"src={cost} alt="cost" />
                            </div>
                            <h3>Customer Churn </h3>
                            <ul>
                                <li>{Variables?.Annual_Attrition_Rate}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--primary)'}}>
                                <img fetchPriority="high" decoding="async"src={margin} alt="margin" />
                            </div>
                            <h3>New Logo % </h3>
                            <ul>
                                <li>{Variables?.Customer_Acquisition_Mix}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--black)'}}>
                                <img fetchPriority="high" decoding="async"src={time} alt="time" />
                            </div>
                            <h3>Risk Rating </h3>
                            <ul>
                                <li>{Variables?.High_Medium_Low}</li>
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
export default CustomerBaseDD;