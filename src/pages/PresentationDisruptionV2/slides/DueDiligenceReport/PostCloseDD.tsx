import Styles from "./styles.module.scss"
const functionalfit = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/functionalfit.png"
const culturalalignment = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/culturalalignment.png"
const synergyvalue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/synergyvalue.png"
const integrationroadmap = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/integrationroadmap.png"

const PostCloseDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PostCloseDD} ${Styles.CoreInvestmentDD}  ${Styles.RevenueModelDD}  ${Styles.IndustryAndMarketDD}`}>
                <div className={`${Styles.ChildBoxWrap}`}>
                    <div className={`${Styles.ChildBox} border-top-0 border-start-0`}>
                        <div>
                            <img src={functionalfit} alt="functionalfit" />
                        </div>
                        <div>
                            <div className={Styles.ChildBoxTitleBox}>
                                <h3 className={Styles.ChildBoxTitle}>Functional Fit: </h3>
                            </div>
                            <div className={Styles.ChildBoxBulletContainer}>
                                <ul >
                                    <li>{Variables?.Overlap_Or_Redundancy_In_Functions}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} border-top-0 border-end-0`}>
                        <div>
                            <img src={culturalalignment} alt="culturalalignment" />
                        </div>
                        <div>
                            <div className={Styles.ChildBoxTitleBox}>
                                <h3 className={Styles.ChildBoxTitle}>Cultural Alignment:</h3>
                            </div>
                            <div className={Styles.ChildBoxBulletContainer}>
                                <ul >
                                    <li>{Variables?.Leadership_Style_Or_Workplace_Compatibility}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap}`}>
                    <div className={`${Styles.ChildBox} border-bottom-0 border-start-0`}>
                        <div>
                            <img src={synergyvalue} alt="synergyvalue" />
                        </div>
                        <div>
                            <div className={Styles.ChildBoxTitleBox}>
                                <h3 className={Styles.ChildBoxTitle}>Synergy Value: </h3>
                            </div>
                            <div className={Styles.ChildBoxBulletContainer}>
                                <ul >
                                    <li>{Variables?.Cost_Savings_Or_Cross_Sell_Opportunity}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} border-bottom-0 border-end-0`}>
                        <div>
                            <img src={integrationroadmap} alt="integrationroadmap" />
                        </div>
                        <div>
                            <div className={Styles.ChildBoxTitleBox}>
                                <h3 className={Styles.ChildBoxTitle}>Integration Roadmap: </h3>
                            </div>
                            <div className={Styles.ChildBoxBulletContainer}>
                                <ul >
                                    <li>{Variables?.Timeline_Or_Critical_Steps}</li>
                                </ul>
                            </div>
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
export default PostCloseDD;