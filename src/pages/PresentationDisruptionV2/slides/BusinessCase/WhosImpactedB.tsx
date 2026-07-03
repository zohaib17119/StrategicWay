import Styles from "./styles.module.scss"
const WhosImpactedB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}style={{gap:'3.5cqw'}}>
                    <div className={Styles.ChildBoxWrapleft} style={{paddingLeft:'1.5cqw'}}>
                        <div className={Styles.ChildBoxBulletContainer} style={{height:'100%'}}>
                            <h4 className={Styles.topTitle}>Influence vs Interest</h4>
                            <div className={Styles.ChildBox} style={{height:'100%'}}>
                                <div className={Styles.ChildBoxBulletContainer} style={{justifyContent:'flex-start',paddingLeft:'1cqw'}}>
                                    <ul>
                                        <li>{Variables?.Stakeholder_Map}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <h4>Key Stakeholders </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.List_Of_Stakeholders}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>Engagement Plan</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Stakeholder_Engagement_Summary}</li>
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
export default WhosImpactedB;