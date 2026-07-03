import Styles from "./styles.module.scss"
const RegionalOpportunityCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RegionalOpportunityCM} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleftParent}>
                        <div className={Styles.ChildBoxWrapleft}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4 className={Styles.topTitle}>Top Growth Region</h4>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <ul>
                                            <li>{Variables?.Top_Growth_Region}</li>
                                        </ul>
                                    </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapleft}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4 className={Styles.topTitle}>Stagnant or Saturated Region</h4>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <ul>
                                            <li>{Variables?.Stagnant_Region}</li>
                                        </ul>
                                    </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Regional Insight</h4>
                                <ul>
                                    <li>{Variables?.Regional_Insight}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxLast}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                            <h4>Recommendation</h4>
                                <ul>
                                    <li>{Variables?.Recommendation}</li>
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
export default RegionalOpportunityCM;