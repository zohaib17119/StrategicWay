import Styles from "./styles.module.scss"

const AdministrativeCheckpointsSE = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Graduation Application: </h3>
                            <ul>
                                <li>{Variables?.Graduation_Application}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Transcript Review: </h3>
                            <ul>
                                <li>{Variables?.Transcript_Review}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Financial Holds: </h3>
                            <ul>
                                <li>{Variables?.Financial_Holds}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Advising Meeting: </h3>
                            <ul>
                                <li>{Variables?.Advising_Meeting}</li>
                            </ul>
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
export default AdministrativeCheckpointsSE;