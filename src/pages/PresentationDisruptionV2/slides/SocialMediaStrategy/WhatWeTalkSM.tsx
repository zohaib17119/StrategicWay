import Styles from "./styles.module.scss"

const contentPillarsChart = {
    type: 'bar',
    data: {
        labels: ['Thought Leadership', 'Client Success', 'Educational', 'Behind Scenes', 'Industry News'],
        datasets: [{
            label: 'Content Focus %',
            data: [30, 25, 20, 15, 10],
            backgroundColor: ['rgb(35,56,73)', 'rgb(30,112,160)', 'rgb(35,148,174)', 'rgb(80,80,80)', 'rgb(160,160,160)'],
            borderRadius: 4,
        }],
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true, max: 40, ticks: { color: '#000', font: { size: 9 } }, grid: { color: 'rgba(0,0,0,0.08)' } },
            x: { ticks: { color: '#000', font: { size: 8 } }, grid: { display: false } },
        },
    },
};

const WhatWeTalkSM = ({ Variables, VisualExplanation}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhereWeSM} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 style={{backgroundColor:'#808080'}} className={Styles.ChildBoxTitle}>Core Pillars</h3>
                                <ul>
                                    <li>{Variables?.Core_Pillars}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 style={{backgroundColor:'#808080'}} className={Styles.ChildBoxTitle}>Strategic Rationale</h3>
                                <ul>
                                    <li>{Variables?.Strategic_Rationale}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 style={{backgroundColor:'#808080'}} className={Styles.ChildBoxTitle}>Alignment with Goals</h3>
                                <ul>
                                    <li>{Variables?.Alignment_With_Goals}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(contentPillarsChart)}`} alt="content pillars" />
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
export default WhatWeTalkSM;