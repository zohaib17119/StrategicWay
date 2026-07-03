import Styles from "./styles.module.scss"
const WhoDoesSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft} style={{paddingLeft:'1.5cqw'}}>
                        <div className={Styles.ChildBoxBulletContainer} style={{height:'100%'}}>
                            <h4 className={Styles.topTitle}>Team Roles</h4>
                            <div className={Styles.ChildBox} style={{height:'100%'}}>
                                <div className={Styles.ChildBoxBulletContainer} style={{justifyContent:'flex-start',paddingLeft:'1cqw'}}>
                                    <ul>
                                        <li>{Variables?.Team_Roles}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <h4>Tools in Use: </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Tools_In_Use}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>Workflow Model: </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Workflow_Model}</li>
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
export default WhoDoesSM;