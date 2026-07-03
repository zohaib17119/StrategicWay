import Styles from "./styles.module.scss"
const measuring = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/four-year.png"
const FourYearGoalSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MeasuringYourSF} ${Styles.FourYearGoalSF} ${Styles.DayQuickSF} ${Styles.MarketingStrategy} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Main Goal:</h3>
                            <h4 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Main_Goal}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Goal 1: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Goal_1}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Goal 2:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Goal_2}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Goal 3: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Goal_3}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Goal 4:</h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Goal_4}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>10-Year Success: </h3>
                            <h3 className={`${Styles.ChildBoxTitle} ${Styles.ChildBoxTitleScroll} ${Styles.globalScrollBar}`}>{Variables?.Ten_Year_Success}</h3>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapN}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Success Timeline </h4>
                            <ul>
                                <li>{Variables?.Success_Timeline}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapImg}>
                      <div className={Styles.ChildBoxImg}>
                        <img fetchPriority="high" decoding="async"src={measuring} alt="measuring" />
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default FourYearGoalSF;