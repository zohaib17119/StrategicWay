import Styles from "./styles.module.scss"
const objective = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/marketsegmentsa.png"

const MarketSegmentsDD = ({Variables, VisualExplanation}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExpandingMarketSB} ${Styles.MarketSegmentsDD} ${Styles.ObjectivesSM}`}>
                <div className={Styles.wrapper}>
                    <div>
                        {/* <img src={`https://quickchart.io/chart?c=${JSON.stringify(VisualExplanation)}`} alt="objective" /> */}
                        <img src={objective} alt="objective" />
                    </div>
                    <div className={Styles.wrapperPoints}>
                        <div className={`${Styles.pointsOne} ${Styles.points}`}>
                            <ul>
                                <li>{Variables?.Total_Addressable_Market} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.pointsTwo} ${Styles.points}`}>
                            <ul>
                                <li>{Variables?.Serviceable_Market} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.pointsThree} ${Styles.points}`}>
                            <ul>
                                <li>{Variables?.Current_Reachable_Market} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.pointsFour} ${Styles.points}`}>
                            <div className={`${Styles.pointsList}`}>
                                <h4>Target Focus Segment </h4>
                                    <ul>
                                        <li>asdd {Variables?.First_90_And_180_Day_Objectives}</li>
                                    </ul>
                            </div>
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

export default MarketSegmentsDD;