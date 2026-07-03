import Styles from "./styles.module.scss"
const RecommendationsAndNextCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RecommendationsAndNextCM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Insight</h3>
                                <ul>
                                    <li>{Variables?.Recommendation_1}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ borderColor: '#1e70a0' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Strategy</h3>
                                <ul>
                                    <li>{Variables?.Recommendation_2}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ borderColor: 'var(--secondary)' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Execution</h3>
                                <ul>
                                    <li>{Variables?.Recommendation_3}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle} style={{ color: 'var(--secondary)' }}>Execution Prompt:</h3>
                                <ul>
                                    <li>{Variables?.Recommendation_4}</li>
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
export default RecommendationsAndNextCM;