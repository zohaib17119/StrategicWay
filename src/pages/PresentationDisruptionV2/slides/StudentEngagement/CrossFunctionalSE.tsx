import Styles from "./styles.module.scss"
const CrossFunctionalSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.TechToolSE} ${Styles.CrossFunctionalSE}`}>
                <div className={Styles.childMainBox}>
                    <div className={Styles.childLeftx}>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Team 1 Contribution</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li>{Variables?.Team_1_Contribution}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                            <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                                <h3 className={Styles.ChildBoxTitle}>Team 2 Contribution</h3>
                            </div>
                            <div className={Styles.ChildBoxBulletContainer}  >
                                <ul >
                                    <li>{Variables?.Team_2_Contribution}</li>
                                </ul>
                            </div>
                    </div>
                    </div>
                    <div className={Styles.childRight}>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Joint Outcome</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Joint_Outcome}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--light-gray)' }}>
                                    <h3 className={Styles.ChildBoxTitle}>Opportunity to Strengthen</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Opportunity_to_Strengthen}</li>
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
export default CrossFunctionalSE;