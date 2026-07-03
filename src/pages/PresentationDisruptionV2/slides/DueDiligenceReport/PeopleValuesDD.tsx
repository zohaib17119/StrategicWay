import Styles from "./styles.module.scss"
const PeopleValuesDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PeopleValuesDD}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Leadership Continuity Risk</h3>
                        </div>
                        <div className={`${Styles.ChildBoxBulletContainer}`}>
                            <ul>
                                <li>{Variables?.Founder_Or_Exec_Turnover_Likelihood}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{borderColor:'var(--dark-primary)'}}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--dark-primary)'}}>Cultural Compatibility</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Operating_Style_And_Core_Values_Comparison}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{borderColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>HR Infrastructure</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Systems_Benefits_Talent_Strategy}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Engagement Signals</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Employee_NPS_Surveys_Or_Turnover_Trends}</li>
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
export default PeopleValuesDD;