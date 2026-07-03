import Styles from "./styles.module.scss"
const Obective = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/objective.png"
const ObjectiveCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ObjectiveCM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.objectImage}>
                        <img fetchPriority="high" decoding="async"src={Obective} alt="Obective" />
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>OBJECTIVE</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Objective}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>HYPOTHESIS 1</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Hypothesis_1}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>HYPOTHESIS 2</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Hypothesis_2}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>RESEARCH</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Research_1}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFive}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>RESEARCH</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Research_2}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxSix}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>CONCLUSION</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Conclusion}</li>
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
export default ObjectiveCM;