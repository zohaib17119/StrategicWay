import Styles from "./styles.module.scss"
const cac = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cac.jpg"
const cltv = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cltv.png"
const retention = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/rate.png"

const CustomerMetricsFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.CustomerMetricsFP} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cac} alt="cac" />
                            <h3>Customer Acquisition Cost (CAC):</h3>
                            <ul>
                                <li>{Variables?.Company_Name}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cltv} alt="cltv" />
                            <h3>Customer Lifetime Value (CLTV):</h3>
                            <ul>
                                <li>{Variables?.CLTV}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={retention} alt="retention" />
                            <h3>Retention Rate:</h3>
                            <ul>
                                <li>{Variables?.RetentionRate}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapBottom}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h4>Market Narrative: {Variables?.CustomerPerformanceNarrative}</h4>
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
export default CustomerMetricsFP;