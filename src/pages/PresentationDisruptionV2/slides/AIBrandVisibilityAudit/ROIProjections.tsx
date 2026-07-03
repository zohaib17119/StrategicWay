import Styles from "./styles.module.scss"

const forecastedrevenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/forecastedrevenue.png"
const budgetallocation = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/budgetallocation.png"
const investmentjustification = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/investmentjustification.png"
const paybackperiod = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/paybackperiod.png"

const ROIProjectionsAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.ROIProjectionsAI} ${Styles.AuditScopeAI} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg} >
                            <img src={forecastedrevenue} alt="forecastedrevenue" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            {/* <h3 className={Styles.ChildBoxTitle} > Keyword Difficulty Index:</h3> */}
                            
                                <h4>{Variables?.Focus_1}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg}>
                            <img src={budgetallocation} alt="budgetallocation" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            {/* <h3 className={Styles.ChildBoxTitle}>AI Answer Rate:</h3> */}
                            
                                <h4>{Variables?.Focus_2}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg}>
                            <img src={investmentjustification} alt="investmentjustification" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            {/* <h3 className={Styles.ChildBoxTitle}>Strategic Keyword Gaps: </h3> */}
                            
                                <h4>{Variables?.Focus_3}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg}>
                            <img src={paybackperiod} alt="paybackperiod" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            {/* <h3 className={Styles.ChildBoxTitle}>Strategic Keyword Gaps: </h3> */}
                            
                                <h4>{Variables?.Focus_4}</h4>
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
export default ROIProjectionsAI