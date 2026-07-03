import Styles from "./styles.module.scss"
const program = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/gpa.png'
const GPAAcademicGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ProgramParticipationSE}`}>
                <div className={Styles.mainChild}>
                    <div className={Styles.mainChildLeft}>
                        <img fetchPriority="high" decoding="async"src={program} alt="program" />
                    </div>
                    <div className={Styles.mainChildRight}>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Cumulative GPA</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Cumulative_GPA}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Program GPA Requirement</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Program_GPA_Requirement}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Honors Eligibility</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Honors_Eligibility}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Academic Alerts</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li>{Variables?.Academic_Alerts}</li>
                                    </ul>
                                </div>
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
export default GPAAcademicGS;