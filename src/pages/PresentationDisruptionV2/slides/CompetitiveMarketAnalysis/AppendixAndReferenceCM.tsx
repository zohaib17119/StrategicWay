import Styles from "./styles.module.scss"
const AppendixAndReferenceCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 className={Styles.topTitle}>Data Source</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:"#1e70a0"}}>
                                    <h3>A</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul style={{color:'#1e70a0'}}>
                                        <li>{Variables?.Data_Source_A}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>B</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Data_Source_B}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <h4>Terminology Reference: </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Terminology_Reference}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>Methodology Note: </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Methodology_Note}</li>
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
export default AppendixAndReferenceCM;