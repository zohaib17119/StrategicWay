import Styles from "./styles.module.scss"

const GeneralEducationGS = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap} style={{marginTop:'8cqw',gap:'1cqw'}}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--secondary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{color:'var(--white)'}}>Core Areas Remaining: </h3>
                            <ul style={{color:'var(--white)'}}>
                                <li>{Variables?.Core_Areas_Remaining}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'#1e70a0'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{color:'var(--white)'}}>Common Hold-Ups: </h3>
                            <ul style={{color:'var(--white)'}}>
                                <li>{Variables?.Common_Hold_Ups}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{color:'var(--white)'}}>Next Enrollment: </h3>
                            <ul style={{color:'var(--white)'}}>
                                <li>{Variables?.Next_Enrollment}</li>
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
export default GeneralEducationGS;