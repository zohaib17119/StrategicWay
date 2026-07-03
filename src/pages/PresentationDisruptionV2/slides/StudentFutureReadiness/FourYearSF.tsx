import Styles from "./styles.module.scss"
const FourYearSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.FourYearSF} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: '#a21609'}}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 1</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul className={Styles.globalScrollBar} style={{color:"#a21609"}}>
                                <li>{Variables?.Phase_1}</li>
                                <h3>Q1-Q2 Actions:</h3>
                                <li>{Variables?.Phase_1_Q1Q2}</li>
                                <h3>Q3-Q4 Actions: </h3>
                                <li>{Variables?.Phase_1_Q3Q4}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 2</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                             <ul className={Styles.globalScrollBar} style={{color:"var(--yellow)"}}>
                                <li>{Variables?.Phase_2}</li>
                                <h3>Focus:</h3>
                                <li>{Variables?.Phase_2_Focus}</li>
                                <h3>Goals: </h3>
                                <li>{Variables?.Phase_2_Goals}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 3</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul className={Styles.globalScrollBar} style={{color:'var(--black)'}}>
                                <li>{Variables?.Phase_3}</li>
                                <h3>Focus:</h3>
                                <li>{Variables?.Phase_3_Focus}</li>
                                <h3>Goals: </h3>
                                <li>{Variables?.Phase_3_Goals}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--light-gray)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Phase 4</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul className={Styles.globalScrollBar} style={{borderColor:'var(--light-gray)'}}>
                                <li>{Variables?.Phase_4}</li>
                                <h3>Focus:</h3>
                                <li>{Variables?.Phase_4_Focus}</li>
                                <h3>Goals: </h3>
                                <li>{Variables?.Phase_4_Goals}</li>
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
export default FourYearSF;