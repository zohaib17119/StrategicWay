import Styles from "./styles.module.scss"

const ScenarioAnalysisFP = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.StreamliningOperationsFP} ${Styles.ScenarioAnalysis} `}>
                <h4>Scenarios:</h4>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h2>01</h2>
                            <ul>
                                <li>{Variables?.Scenario_1} </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h2>02</h2>
                            <ul>
                                <li>{Variables?.Scenario_1} </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h2>03</h2>
                            <ul>
                                <li>{Variables?.Scenario_1} </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Tradeoff Summary: </h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.ScenarioTradeoffs}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Impact Ranges:</h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.ScenarioComparisons}</h4>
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
export default ScenarioAnalysisFP;