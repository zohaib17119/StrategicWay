import Styles from "./styles.module.scss"

const EnablingSeamless = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BulletContainerMB}`}>     
                <div>
                    <ul className="mb-1">
                        <li><b> Interdepartmental Touchpoints: </b> {Variables?.DepartmentalTouchpoints}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Execution Priorities: </b> {Variables?.SharedExecutionGoals}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Collaboration Tools: </b> {Variables?.RobiCollaborationTools}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Visibility & Tracking: </b> {Variables?.RealTimeVisibilityElements}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Key Success Drivers: </b> {Variables?.KPISuccessDrivers}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default EnablingSeamless;