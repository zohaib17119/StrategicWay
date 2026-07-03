import Styles from "./styles.module.scss"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/segmenta.png"
const cash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/segmentb.png"

const EngagementbySE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EngagementbySE} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                            <h3>Segment 1</h3>
                            <h4>{Variables?.Segment_1}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cash} alt="cash" />
                            <h3>Segment 2</h3>
                            <h4>{Variables?.Segment_2}</h4>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Engagement Pattern:</h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.Engagement_Pattern}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Strategic Implication:</h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.Strategic_Implication}</h4>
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
export default EngagementbySE;