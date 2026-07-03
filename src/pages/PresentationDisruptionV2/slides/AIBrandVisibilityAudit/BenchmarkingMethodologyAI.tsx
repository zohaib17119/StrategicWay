import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/benchmarkingmethodology.png"

const BenchmarkingMethodologyAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <h4 className="m-0">Selection Funnel</h4>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} text-center`} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Market Risks: </h3>
                                <h4 className={`graphik-reg text-center`}>{Variables?.Market_Risk}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} text-center`} style={{margin:'0 auto',border: 'none',width:'90%' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Technical Risks: </h3>
                                <h4 className={`graphik-reg text-center`}>{Variables?.Technical_Risks}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} text-center`} style={{margin:'0 auto',border: 'none',width:'85%' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Financial Risks: </h3>
                                <h4 className={`graphik-reg text-center`}>{Variables?.Financial_Risks}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            {/* <img src={who} alt="who" /> */}
                            {/* <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=200&height=200&c=${JSON.stringify(VisualExplanation)}`}/> */}
                            <img
  fetchPriority="high"
  decoding="async"
  src={`https://quickchart.io/chart?width=420&height=300&c=${encodeURIComponent(
    JSON.stringify(VisualExplanation)
  )}`}
/>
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
export default BenchmarkingMethodologyAI;