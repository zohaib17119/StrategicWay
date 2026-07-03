import Styles from "./styles.module.scss"

const VoiceofSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EngagementbySE} ${Styles.VoiceofSE} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h3>Top Positive Theme</h3>
                            <ul>
                                <li>{Variables?.Top_Positive_Theme}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h3>Top Concern Theme</h3>
                            <ul>
                                <li>{Variables?.Top_Concern_Theme}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h3>Urgency Signal</h3>
                            <ul>
                                <li>{Variables?.Urgency_Signal}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Feedback Channel: </h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.Feedback_Channel}</h4>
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
export default VoiceofSE;