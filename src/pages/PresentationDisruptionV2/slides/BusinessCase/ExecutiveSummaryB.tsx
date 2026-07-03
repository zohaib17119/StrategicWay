import Styles from "./styles.module.scss"
const ExecutiveSummaryB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.ExecutiveSummaryB}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Opportunity Statement
                             </h3>
                            <h4>
                                {Variables?.Summary_Of_Business_Need}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Business case objectives
                            </h3>
                            <h4>
                                {Variables?.One_Liner_Solution_Description}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)'}} > 
                                ROI/Value Case
                            </h3>
                            <h4>
                                {Variables?.High_Level_Benefit_Projection}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)'}} >
                                Sponsor
                            </h3>
                            <h4>
                                {Variables?.Action_Requested}
                            </h4>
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
export default ExecutiveSummaryB;