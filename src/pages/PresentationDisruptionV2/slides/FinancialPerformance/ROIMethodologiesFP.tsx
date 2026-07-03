import Styles from "./styles.module.scss"
const simple = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/simple.png"
const returna = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/return.png"
const internal = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/internal.png"
const payback = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/payback.png"
const ROIMethodologiesFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM } ${Styles.ROIMethodologiesFP} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={simple} alt="simple" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Simple ROI</h3>
                                    <ul>
                                        <li>{Variables?.SimpleROI}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={returna} alt="returna" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Return on Invested Capital (ROIC)</h3>
                                    <ul>
                                        <li> {Variables?.ROIC}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={internal} alt="internal" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Internal Rate of Return (IRR)</h3>
                                    <ul>
                                        <li> {Variables?.IRR}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={payback} alt="payback" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Payback Period:</h3>
                                    <ul>
                                        <li> {Variables?.PaybackPeriod}</li>
                                    </ul>
                                </div>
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
export default ROIMethodologiesFP;