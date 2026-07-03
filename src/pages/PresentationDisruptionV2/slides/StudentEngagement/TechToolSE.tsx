import Styles from "./styles.module.scss"
const TechToolSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.TechToolSE}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Top Used Tool</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Top_Used_Tool}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Underutilized Tool</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Underutilized_Tool}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Usage Trend</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li>{Variables?.Usage_Trend}</li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Tool Impact Insight</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li>{Variables?.Tool_Impact_Insight}</li>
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
export default TechToolSE;