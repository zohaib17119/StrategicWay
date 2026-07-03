import Styles from "./styles.module.scss"
const EngagementImprovementSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 1</h3>
                            <h3 className={Styles.ChildBoxTitle}>(Start of Term)</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Phase_1}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 2</h3>
                            <h3 className={Styles.ChildBoxTitle}>(Mid-Term)</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                               <li>{Variables?.Phase_2}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 3</h3>
                            <h3 className={Styles.ChildBoxTitle}>(Pre-Break)</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                               <li>{Variables?.Phase_3}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 4</h3>
                            <h3 className={Styles.ChildBoxTitle}>(End of Term)</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li>{Variables?.Phase_4}</li>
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
export default EngagementImprovementSE;