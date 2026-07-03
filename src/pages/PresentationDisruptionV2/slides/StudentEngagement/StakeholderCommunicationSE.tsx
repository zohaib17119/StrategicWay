import Styles from "./styles.module.scss"

const StakeholderCommunicationSE = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Advising:</h3>
                            <ul>
                                <li style={{listStyleType:'none'}} className="text-center">Weekly 1:1s with CRM data touchpoints</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Faculty:</h3>
                            <ul>
                                <li style={{listStyleType:'none'}} className="text-center">Monthly engagement dashboard emails</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Student Support:</h3>
                            <ul>
                                <li style={{listStyleType:'none'}} className="text-center">Bi-weekly Sequences for nudges</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Executive Leadership: </h3>
                            <ul>
                                <li style={{listStyleType:'none'}} className="text-center">Quarterly Robi-powered strategy reviews</li>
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
export default StakeholderCommunicationSE;