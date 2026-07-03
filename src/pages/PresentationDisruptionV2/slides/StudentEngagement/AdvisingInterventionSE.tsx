import Styles from "./styles.module.scss"
const AdvisingInterventionSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RegulatoryAndPolicyCM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--secondary)'}} className={Styles.ChildBoxTitle}>Intervention Count</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--secondary)'}}>
                                <li>{Variables?.Intervention_Count}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'#1e70a0'}} className={Styles.ChildBoxTitle}>Response Rate</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li>{Variables?.Response_Rate}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--primary)'}} className={Styles.ChildBoxTitle}>Intervention Format</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li>{Variables?.Intervention_Format}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Notable Outcome</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Notable_Outcome}</li>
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
export default AdvisingInterventionSE;