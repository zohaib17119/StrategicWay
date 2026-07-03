import Styles from "./styles.module.scss"

const ExecutiveSummary = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BulletContainerMB}`}>     
                <div>
                    <ul className="mb-1">
                        <li>Targeted improvements through {Variables?.SegmentationApproach}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li>Workflow reengineering using {Variables?.ChannelTechniques}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li>Accelerated throughput and reduced cycle time via {Variables?.SalesEnablementMethods}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li>Strategic pivot to {Variables?.EngagementModel} to drive agile operations</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummary;