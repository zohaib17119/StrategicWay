import Styles from "./styles.module.scss"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/double-arrow.png"

const BuildingCriticalSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BuildingCriticalSF}  `}>
                <div className={Styles.wrap}>
                    <div className={`${Styles.child} ${Styles.first}`}>
                        <h4 className={Styles.top}>Skills Matrix </h4>
                        <div className={`${Styles.content} ${Styles.globalScrollBar} ${Styles.contentSecond}`}>
                            <ul>
                                <h4>Current Strengths:</h4>
                                <li> {Variables?.Current_Strength_1}</li>
                                <li> {Variables?.Current_Strength_2}</li>
                                <li> {Variables?.Current_Strength_3}</li>
                            </ul>
                            <ul>
                                <h4>Skill Priorities: </h4>
                                <li> High Priority: {Variables?.Priority_Skill_1},{Variables?.Priority_Skill_2}</li>
                                <li>Medium Priority: {Variables?.Medium_Priority_Skills}</li>
                                <li>Lower Priority:  {Variables?.Lower_Priority_Skills}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.second}`}>
                        <div className={`${Styles.content} ${Styles.contentSecond}`}>
                            <ul>
                                <h4>Development Timeline </h4>
                                <li> Skill Proficiency Tracking </li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.third}`}>
                        <div className={`${Styles.content} ${Styles.globalScrollBar} ${Styles.contentSecond}`}>
                            <div>
                                <h4>Math </h4>
                                <h4 className="graphik-reg">{Variables?.Math_Current_Level} → {Variables?.Math_Target_Level} </h4>
                                <img fetchPriority="high" decoding="async"src={arrow} alt="arrow" />
                                <h4 className="graphik-reg">{Variables?.Math_Timeline} </h4>
                                <h4 className="graphik-reg">Support: {Variables?.Math_Support} </h4>
                            </div>
                        </div>
                        <div className={`${Styles.content} ${Styles.globalScrollBar} ${Styles.contentSecond}`}>
                            <div>
                                <h4>Programming </h4>
                                <h4 className="graphik-reg"> {Variables?.Programming_Resources}</h4>
                                <img fetchPriority="high" decoding="async"src={arrow} alt="arrow" />
                                <h4 className="graphik-reg"> {Variables?.Programming_Timeline}</h4>
                                <h4 className="graphik-reg">Resources: {Variables?.Programming_Path}</h4>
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

export default BuildingCriticalSF;