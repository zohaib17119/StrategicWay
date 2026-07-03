import Styles from "./styles.module.scss"
const DayQuickSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.DayQuickSF} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)',clipPath:'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 0% 50%)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Week 1 Actions:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Week1_Actions}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Week 2 Actions: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Week2_Actions}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: 'var(--yellow)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Week 3-4 Actions:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Week3to4_Actions}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: '#a21609' }}>
                            <h3 className={Styles.ChildBoxTitle}>Month 2 Milestone:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Month2_Milestone}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{backgroundColor: '#a21609' }}>
                            <h3 className={Styles.ChildBoxTitle}>Month 3 Goals:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Month3_Goals}</h3>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapN}>
                      <div className={Styles.ChildBox}>
                        <h4 className={Styles.topHeading}>Extended Focus</h4>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul className={`${Styles.globalScrollBar} ${Styles.listScrollBar}`}>
                                <li>Spring Semester Focus: 
                                    <ul>
                                        <li>{Variables?.Spring_Semester_Focus}</li>
                                    </ul>
                                </li>
                                <li>Summer After Freshman: 
                                    <ul>
                                        <li>{Variables?.Summer_After_Freshman}</li>
                                    </ul>
                                </li>
                                <li>Fall Sophomore Focus: 
                                    <ul>
                                        <li>{Variables?.Fall_Sophomore_Focus}</li>
                                    </ul>
                                </li>
                                <li>Continuing Pattern: 
                                    <ul>
                                        <li>{Variables?.Continuing_Pattern}</li>
                                    </ul>
                                </li>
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
export default DayQuickSF;