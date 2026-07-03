import Styles from "./styles.module.scss"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/investmentp.png"

const InvestmentSF = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BuildingCriticalSF} ${Styles.InvestmentSF}  `}>
                <div className={Styles.wrap}>
                    <div className={`${Styles.child} ${Styles.first} ${Styles.left}`}>
                        <div className={`${Styles.content} ${Styles.contentSecond}`}>
                            <ul>
                                <li><b>Tuition and Fees:</b> {Variables?.Tuition_Fees}</li>
                                <li><b>Living Expenses:</b> {Variables?.Living_Expenses}</li>
                                <li><b>Professional Development:</b> {Variables?.Professional_Development}</li>
                                <li><b>Networking and Travel:</b> {Variables?.Networking_Travel}</li>
                                <li><b>Technology and Equipment:</b> {Variables?.Technology_Equipment}</li>
                            </ul>
                        </div>
                        <div className={Styles.Image}>
                            <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=500&height=500&c=${JSON.stringify(VisualExplanation)}`} alt="arrow" />
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.first} ${Styles.right}`}>
                        <h4 className={Styles.top}>ROI</h4>
                        <div className={`${Styles.content} ${Styles.contentSecond}`}>
                            <div className={Styles.lines}>
                                <h4>Total Investment:</h4>
                                <h4 className="graphik-reg">{Variables?.Total_Investment}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4 className="c-gray">Starting Salary:</h4>
                                <h4 className="c-gray graphik-reg"> {Variables?.Starting_Salary}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4 className="c-gray">Year 3 Salary:</h4>
                                <h4 className="c-gray graphik-reg"> {Variables?.Year3_Salary}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4 className="c-gray">Year 5 Salary:</h4>
                                <h4 className="c-gray graphik-reg"> {Variables?.Year5_Salary}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4>10-Year Earnings:</h4>
                                <h4 className="graphik-reg"> {Variables?.Year10_Salary}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4>Net Profit:</h4>
                                <h4 className="graphik-reg"> {Variables?.Net_Profit}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4>Annual Return Rate:</h4>
                                <h4 className="graphik-reg"> {Variables?.Annual_Return_Rate}</h4>
                            </div>
                            <div className={Styles.lines}>
                                <h4>Financing Strategy:</h4>
                                <h4 className="graphik-reg"> {Variables?.Financing_Strategy}</h4>
                            </div>
                            <div className={Styles.lines} style={{border:'none'}}>
                                <h4>Best Markets:</h4>
                                <h4 className="graphik-reg"> {Variables?.Best_Markets}</h4>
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

export default InvestmentSF;