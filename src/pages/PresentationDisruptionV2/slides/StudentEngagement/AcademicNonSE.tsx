import Styles from "./styles.module.scss"
const AcademicNonSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PurposeAndVisionSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Top Academic Challenge</h3>
                            <ul className="c-white">
                                <li>{Variables?.Academic_Barrier}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor: '#1e70a0'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Top Non-Academic Challenge</h3>
                            <ul className="c-white">
                                <li>{Variables?.Non_Academic_Barrier}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Intersection Example</h3>
                            <ul >
                                <li>{Variables?.Integrated_Support_Tactic}</li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Support Strategy:</h3>
                            <ul >
                                <li>{Variables?.Student_Feedback_Theme}</li>
                            </ul>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default AcademicNonSE;