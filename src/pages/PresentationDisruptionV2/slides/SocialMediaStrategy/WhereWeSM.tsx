import Styles from "./styles.module.scss"

const buildCompetitorScatterChart = (Variables) => {
    const datasets = [
        {
            label: Variables?.Company_Scatter_Label || 'Your Brand',
            data: [{ x: parseFloat(Variables?.Company_Scatter_X) || 55, y: parseFloat(Variables?.Company_Scatter_Y) || 60 }],
            backgroundColor: 'rgb(35,56,73)',
            pointRadius: 10,
            pointHoverRadius: 12,
        },
        {
            label: Variables?.Competitor_1_Scatter_Label || 'Competitor 1',
            data: [{ x: parseFloat(Variables?.Competitor_1_Scatter_X) || 70, y: parseFloat(Variables?.Competitor_1_Scatter_Y) || 75 }],
            backgroundColor: 'rgb(30,112,160)',
            pointRadius: 8,
            pointHoverRadius: 10,
        },
        {
            label: Variables?.Competitor_2_Scatter_Label || 'Competitor 2',
            data: [{ x: parseFloat(Variables?.Competitor_2_Scatter_X) || 40, y: parseFloat(Variables?.Competitor_2_Scatter_Y) || 50 }],
            backgroundColor: 'rgb(35,148,174)',
            pointRadius: 8,
            pointHoverRadius: 10,
        },
        {
            label: Variables?.Competitor_3_Scatter_Label || 'Competitor 3',
            data: [{ x: parseFloat(Variables?.Competitor_3_Scatter_X) || 30, y: parseFloat(Variables?.Competitor_3_Scatter_Y) || 65 }],
            backgroundColor: 'rgb(140,140,140)',
            pointRadius: 7,
            pointHoverRadius: 9,
        },
    ];
    return {
        type: 'scatter',
        data: { datasets },
        options: {
            responsive: true,
            plugins: { legend: { display: true, position: 'top', labels: { color: '#000', font: { size: 9 } } } },
            scales: {
                x: { title: { display: true, text: 'Traffic Volume', color: '#000', font: { size: 9 } }, min: 0, max: 100, ticks: { color: '#000', font: { size: 8 } } },
                y: { title: { display: true, text: 'Social Engagement', color: '#000', font: { size: 9 } }, min: 0, max: 100, ticks: { color: '#000', font: { size: 8 } } },
            },
        },
    };
};

const WhereWeSM = ({ Variables, VisualExplanation }) => {
    const scatterChart = buildCompetitorScatterChart(Variables);
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhereWeSM} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(scatterChart)}`} alt="competitor positioning" />
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Category Trends</h3>
                                <ul>
                                    <li>{Variables?.Category_Trends}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Gaps & White Space</h3>
                                <ul>
                                    <li>{Variables?.Gaps_And_White_Space}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Advantage Framing</h3>
                                <ul>
                                    <li>{Variables?.Advantage_Framing}</li>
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
export default WhereWeSM;