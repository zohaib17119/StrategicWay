import Styles from "./styles.module.scss"

const MeasuringWhatAI = ({ Variables }) => {
    console.log("45", Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.AuditScopeAI} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{paddingTop:'5cqw'}}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>AI Visibility Score Improvement</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.AIScore}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{paddingTop:'5cqw'}}> 
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--dark-primary)'}}>Query Match Coverage</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--dark-primary)'}}>
                                <li>{Variables?.QueryCoverage}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{paddingTop:'5cqw'}}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Conversion Attribution Growth</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li>{Variables?.ConversionImpact}</li>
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
export default MeasuringWhatAI;