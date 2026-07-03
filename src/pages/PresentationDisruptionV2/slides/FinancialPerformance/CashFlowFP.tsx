import Styles from "./styles.module.scss"
const Building = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cash-flow.png"

const CashFlowFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CashFlowFP} ${Styles.BuildingTheRightSB}  ${Styles.CompanyProfileSB}`}>
                <div className={Styles.BuildImage}>
                    <img fetchPriority="high" decoding="async"src={Building} alt="Building" />
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Operating Activities</h3>
                            <ul>
                                <li>{Variables?.OperatingCashFlow}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Investing Activities</h3>
                            <ul>
                                <li>{Variables?.InvestingCashFlow}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Net Cash Flow</h3>
                            <ul>
                                <li>{Variables?.NetCashFlow}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Financing Activities</h3>
                            <ul>
                                <li>{Variables?.FinancingCashFlow}</li>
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
export default CashFlowFP;