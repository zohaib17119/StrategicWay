import Styles from "./styles.module.scss"
const ActivatingEvery = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Brand Strategy</h4>
                            <h5>{Variables?.BrandOpsContribution || "Drive brand growth and market dominance with Robi's real-time data insights and instant strategic execution tailored to your brand goals."}</h5>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>People & Organization</h4>
                            <h5>{Variables?.PeopleOpsContribution || "Empower your workforce and build a thriving culture as Robi drives engagement, tracks performance, and executes personalized development programs."}</h5>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Sales & Marketing</h4>
                            <h5>{Variables?.SalesOpsContribution || "Accelerate sales and unlock new market opportunities as Robi automates outreach, optimizes campaigns, and drives measurable sales growth across all channels."}</h5>
                        </div>

                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} mt-3`}>
                     <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Customer Experience</h4>
                            <h5>{Variables?.CXOpsContribution || "Enhance customer retention and satisfaction by leveraging Robi's AI-driven insights to personalize experiences and execute real-time customer engagement strategies."}</h5>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#a6a6a6' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Technology & Digital</h4>
                            <h5>{Variables?.TechOpsContribution || "Future-proof with Robi's AI-driven strategies. Integrating with HRIS, CRM, and ATS, Robi turns data into insights and executes tech initiatives in real time for peak performance."}</h5>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#d9d9d9' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Operations</h4>
                            <h5>{Variables?.OpsContribution || "Optimize operations and streamline processes as Robi automates workflows, improves efficiency, and drives operational excellence across your organization."}</h5>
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
export default ActivatingEvery;
