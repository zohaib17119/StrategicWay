import Styles from "./styles.module.scss"
const primary = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/primary.png"
const behavior = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/behavior.png"
const platform = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/platform.png"

const buildAudiencePieChart = (Variables) => {
    const labels = [
        Variables?.Audience_Segment_1_Label || 'Segment 1',
        Variables?.Audience_Segment_2_Label || 'Segment 2',
        Variables?.Audience_Segment_3_Label || 'Segment 3',
        Variables?.Audience_Segment_4_Label || 'Segment 4',
    ];
    const data = [
        parseFloat(Variables?.Audience_Segment_1_Value) || 35,
        parseFloat(Variables?.Audience_Segment_2_Value) || 28,
        parseFloat(Variables?.Audience_Segment_3_Value) || 22,
        parseFloat(Variables?.Audience_Segment_4_Value) || 15,
    ];
    return {
        type: 'pie',
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: ['rgb(35,56,73)', 'rgb(30,112,160)', 'rgb(35,148,174)', 'rgb(120,120,120)'],
            }],
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true, position: 'right', labels: { color: '#000', font: { size: 10 } } },
            },
        },
    };
};

const WhoWeSM = ({ Variables, VisualExplanation }) => {
    const pieChart = buildAudiencePieChart(Variables);
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(pieChart)}`} alt="audience segments" />
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxImage}>
                                <img fetchPriority="high" decoding="async"src={primary} alt="primary" />
                            </div>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Primary Personas:</h3>
                                <ul>
                                    <li>{Variables?.Primary_Personas}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxImage}>
                                <img fetchPriority="high" decoding="async"src={behavior} alt="behavior" />
                            </div>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Behaviors & Triggers:</h3>
                                <ul>
                                    <li>{Variables?.Behaviors_And_Triggers}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxImage}>
                                <img fetchPriority="high" decoding="async"src={platform} alt="platform" />
                            </div>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Platform Preferences:</h3>
                                <ul>
                                    <li>{Variables?.Platform_Preferences}</li>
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
export default WhoWeSM;