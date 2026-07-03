import Styles from "./styles.module.scss"
const LearningFromSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.KeyDecisions}`} style={{aspectRatio: '15/6'}}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.boxParent}>
                        <h3>Retrospective Structure</h3>
                        <div className={Styles.ChildBox} style={{ border: '0.01cqw dashed var(--black)',height :"100%",  backgroundColor: 'white'  }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Retrospective_Structure}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.boxParent}>
                        <h3>Meeting Cadence</h3>
                        <div className={Styles.ChildBox} style={{ height: '100%', backgroundColor: '#f2f2f2' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Meeting_Cadence}</li>
                                </ul>
                            </div>

                        </div>
                    </div>
                    <div className={Styles.boxParent}>
                        <h3>Success Criteria</h3>
                        <div className={Styles.ChildBox} style={{ backgroundColor: 'var(--secondary)', height: '100%' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul style={{color:"var(--white)"}}>
                                    <li>{Variables?.Success_Criteria}</li>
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
export default LearningFromSM;