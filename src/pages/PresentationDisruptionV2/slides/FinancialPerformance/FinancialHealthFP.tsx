import Styles from "./styles.module.scss"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/revenuea.png"
const cash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cash.png"
const profit = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/profita.png"

const FinancialHealthFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.StreamliningOperationsFP} `}>
                <h4 className="text-center">Key Metrics</h4>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={profit} alt="profit" />
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cash} alt="cash" />
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Metric Display Summary:</h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.MetricDisplaySummary}</h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Resulting Business Impact:</h3>
                            <h4 className={Styles.ChildBoxTitle}>{Variables?.ResultingBusinessImpact}</h4>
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
export default FinancialHealthFP;