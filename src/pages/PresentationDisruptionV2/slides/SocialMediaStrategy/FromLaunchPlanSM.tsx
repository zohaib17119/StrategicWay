import Styles from "./styles.module.scss"
const FromLaunchPlanSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.SocialPostingSM} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Scale Milestones</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{border: 'none'}}>
                                <li>{Variables?.Scale_Milestones}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Resource Investment</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{border: 'none'}}>
                               <li>{Variables?.Resource_Investment}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Strategic Extensions</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}>
                            <ul style={{border: 'none'}}>
                               <li>{Variables?.Strategic_Extensions}</li>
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
export default FromLaunchPlanSM;