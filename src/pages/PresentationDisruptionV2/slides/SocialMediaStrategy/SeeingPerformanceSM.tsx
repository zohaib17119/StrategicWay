import Styles from "./styles.module.scss"

const performanceChart = {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [
            { label: 'Reach', data: [1200, 1800, 2400, 3100, 3800, 4600], borderColor: 'rgb(35,56,73)', backgroundColor: 'rgba(35,56,73,0.12)', tension: 0.4, fill: true },
            { label: 'Engagement', data: [80, 120, 180, 240, 310, 400], borderColor: 'rgb(35,148,174)', backgroundColor: 'rgba(35,148,174,0.12)', tension: 0.4, fill: true },
        ],
    },
    options: {
        responsive: true,
        plugins: { legend: { display: true, position: 'top', labels: { color: '#000', font: { size: 10 } } } },
        scales: {
            y: { beginAtZero: true, ticks: { color: '#000', font: { size: 9 } }, grid: { color: 'rgba(0,0,0,0.08)' } },
            x: { ticks: { color: '#000', font: { size: 9 } }, grid: { display: false } },
        },
    },
};

const SeeingPerformanceSM = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}  ${Styles.SeeingPerformanceSM}  ${Styles.BeingReadySM}  ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleftWrap}>
                        <div className={Styles.ChildBoxWrapleft}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4 className={Styles.topTitle}>Dashboard Layout</h4>
                                <div className={Styles.ChildBox}>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <ul>
                                            <li>{Variables?.Dashboard_Layout}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapleft}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4 className={Styles.topTitle}>Metric Categories</h4>
                                <div className={Styles.ChildBox}>
                                    <div className={Styles.ChildBoxBulletContainer} >
                                        <ul>
                                            <li>{Variables?.Metric_Categories}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(performanceChart)}`} alt="performance chart" />
                        </div>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h4>Real-Time Feedback Loops</h4>
                                <ul>
                                    <li>{Variables?.Real_Time_Feedback_Loops}</li>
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
export default SeeingPerformanceSM;