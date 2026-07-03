import Styles from "./styles.module.scss"
const credit = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/project.png'
const ProjectedGraduationGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ProjectedGraduationGS} ${Styles.CreditCompletionGS}`}>
                <div className={Styles.mainChild}>
                    <div className={Styles.mainChildRight}>
                        <img fetchPriority="high" decoding="async"src={credit} alt="credit" />
                    </div>
                    <div className={Styles.mainChildLeft}>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                                <div className={Styles.ChildBoxTitleBox}>
                                    <h3 className={Styles.ChildBoxTitle}>Target Term</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer}  >
                                    <ul >
                                        <li>{Variables?.Target_Term}</li>
                                    </ul>
                                </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                                <div className={Styles.ChildBoxTitleBox}>
                                    <h3 className={Styles.ChildBoxTitle}>Remaining Credits</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer}  >
                                    <ul >
                                        <li>{Variables?.Remaining_Credits}</li>
                                    </ul>
                                </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                                <div className={Styles.ChildBoxTitleBox}>
                                    <h3 className={Styles.ChildBoxTitle}>Key Milestones</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer}  >
                                    <ul >
                                        <li>{Variables?.Key_Milestones}</li>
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
export default ProjectedGraduationGS;