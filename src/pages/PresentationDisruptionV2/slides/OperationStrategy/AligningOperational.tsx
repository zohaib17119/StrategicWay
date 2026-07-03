import Styles from "./styles.module.scss"
const align = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/align.png"

const AligningOperational = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.valueProposition} ${Styles.VisibilityDecisions}`}>  
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.Visibilitylist}>
                        <div>
                            <ul>
                                <li><b> Enterprise OKR Themes:</b> {Variables?.OKRAlignmentThemes}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><b>Team-Level Focus Areas:</b> {Variables?.TeamLevelObjectives}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><b>Cross-Functional Execution Zones:</b> {Variables?.CrossFunctionalGoals}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><b>Operating Model Pillars:</b> {Variables?.OperatingModelPillars}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><b>Transformation Milestones: </b>{Variables?.CrawlWalkRunPhases}</li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <img fetchPriority="high" decoding="async"src={align} alt="align" />
                    </div>
                </div>   
               
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AligningOperational;