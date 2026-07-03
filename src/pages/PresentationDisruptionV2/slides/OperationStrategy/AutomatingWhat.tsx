import Styles from "./styles.module.scss"
const AutomatingWhat = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Workflow Challenges</h3>
                            <h4>
                                {Variables?.WorkflowChallenges}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Opportunities for Automation</h3>
                            <h4>
                                {Variables?.AutomationOpportunities}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Capabilities in Action</h3>
                            <h4>
                                {Variables?.RobiWorkflowCapabilities}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Targeted Processes</h3>
                            <h4>
                                {Variables?.TargetedProcesses}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Efficiency Gains</h3>
                            <h4>
                                {Variables?.EfficiencyMetrics}
                            </h4>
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
export default AutomatingWhat;