import Styles from "./styles.module.scss"
const LongTermAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'0.5cqw'}}>
                    <div className={Styles.ChildBox} style={{marginTop:'5cqw'}}>
                        <h4 style={{paddingRight:'15cqw'}}>AI Schema Integration & Structured Data</h4>
                        <hr className="mt-0" />
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--secondary)',clipPath:'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 0% 50%)' }}>
                            <h3 className={Styles.ChildBoxTitle}>{Variables?.SchemaPlan}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{marginTop:'5cqw'}}>
                        <h4 style={{paddingRight:'12cqw'}}>Answer Engine Optimization (AEO) Governance</h4>
                        <hr className="mt-0" />
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>{Variables?.SchemaPlan}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{marginTop:'5cqw'}}>
                        <h4 style={{paddingRight:'15cqw'}}>Proprietary Query Funnel Tools</h4>
                        <hr className="mt-0" />
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>{Variables?.SchemaPlan}</h3>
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
export default LongTermAI;