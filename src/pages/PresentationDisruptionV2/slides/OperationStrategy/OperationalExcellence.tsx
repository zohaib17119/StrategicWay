import Styles from "./styles.module.scss"
const OperationalExcellence = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--black)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Brand Strategy</h3>
                            <h4>
                                {Variables?.BrandExcellenceInsight || "Operationalizes your brand through campaign alignment and cultural clarity."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--secondary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >People & Organization</h3>
                            <h4>
                                {Variables?.PeopleExcellenceInsight || "Aligns skills and goals with business needs through learning, reviews, and recognition."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: '#1e70a0' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Sales & Marketing</h3>
                            <h4>
                                {Variables?.SalesExcellenceInsight || "Delivers precision targeting, channel strategy, and customer conversion."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Customer Experience</h3>
                            <h4>
                                {Variables?.CXExcellenceInsight || "Ensures satisfaction and loyalty through omnichannel consistency and NPS feedback loops."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: '#a6a6a6' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Technology & Digital</h3>
                            <h4>
                                {Variables?.TechExcellenceInsight || "Powers automation, digital transformation, and secure infrastructure."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: '#d9d9d9' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Operations</h3>
                            <h4>
                                {Variables?.OpsExcellenceInsight || "Builds the workflows, benchmarks, and executional backbone that hold it all together."}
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
export default OperationalExcellence;
