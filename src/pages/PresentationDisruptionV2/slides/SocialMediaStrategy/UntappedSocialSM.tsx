import Styles from "./styles.module.scss"

const untappedChart = {
    type: 'bubble',
    data: {
        datasets: [
            { label: 'Threads', data: [{ x: 30, y: 75, r: 18 }], backgroundColor: 'rgba(35,56,73,0.75)' },
            { label: 'LinkedIn Newsletter', data: [{ x: 55, y: 80, r: 22 }], backgroundColor: 'rgba(30,112,160,0.75)' },
            { label: 'YouTube Shorts', data: [{ x: 70, y: 60, r: 20 }], backgroundColor: 'rgba(35,148,174,0.75)' },
            { label: 'Bluesky', data: [{ x: 15, y: 65, r: 12 }], backgroundColor: 'rgba(100,100,100,0.75)' },
            { label: 'Pinterest', data: [{ x: 20, y: 50, r: 14 }], backgroundColor: 'rgba(160,160,160,0.75)' },
        ],
    },
    options: {
        responsive: true,
        plugins: { legend: { display: true, position: 'top', labels: { color: '#000', font: { size: 9 } } } },
        scales: {
            x: { title: { display: true, text: 'Competition Level', color: '#000', font: { size: 9 } }, min: 0, max: 100, ticks: { color: '#000', font: { size: 8 } } },
            y: { title: { display: true, text: 'Audience Opportunity', color: '#000', font: { size: 9 } }, min: 0, max: 100, ticks: { color: '#000', font: { size: 8 } } },
        },
    },
};

const UntappedSocialSM = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Opportunity Zones:</h3>
                                <ul>
                                    <li>{Variables?.Opportunity_Zones}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Untapped Channels:</h3>
                                <ul>
                                    <li>{Variables?.Untapped_Channels}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Growth Potential:</h3>
                                <ul>
                                    <li>{Variables?.Growth_Potential}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(untappedChart)}`} alt="untapped channels" />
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
export default UntappedSocialSM;