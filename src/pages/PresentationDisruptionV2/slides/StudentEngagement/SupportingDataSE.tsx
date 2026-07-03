import Styles from "./styles.module.scss"
const SupportingDataSE = ({ Variables }) => {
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
                                        <li>{Variables?.Supplement_1}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>B</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Supplement_2}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <h4>Glossary Term 1: </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Supplement_3}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>Glossary Term 2: </h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Supplement_4}</li>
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
export default SupportingDataSE;