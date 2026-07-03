import Styles from "./styles.module.scss"

const objectivesChart = {
    type: 'bar',
    data: {
        labels: ['Awareness', 'Engagement', 'Conversion'],
        datasets: [{
            label: 'Social Media Goals',
            data: [8, 12, 16],
            backgroundColor: ['rgb(35,56,73)', 'rgb(30,112,160)', 'rgb(35,148,174)'],
            borderRadius: 4,
        }],
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { display: true, position: 'top', labels: { color: 'rgb(0,0,0)', font: { size: 11 } } },
        },
        scales: {
            y: { beginAtZero: true, ticks: { color: 'rgb(0,0,0)', font: { size: 10 } }, grid: { color: 'rgba(0,0,0,0.08)' } },
            x: { ticks: { color: 'rgb(0,0,0)', font: { size: 10 } }, grid: { display: false } },
        },
    },
};

const ObjectivesSM = ({Variables, VisualExplanation}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.ExpandingMarketSB} ${Styles.ObjectivesSM}`}>
                <div className={Styles.wrapper}>
                    <div>
                        <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(objectivesChart)}`} alt="objective" />
                    </div>
                    <div className={Styles.wrapperPoints}>
                        <div>
                            <ul>
                                <li><b>Business Goals: </b>
                                    <ul>
                                        <li>{Variables?.Business_Goals}</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><b>Strategic Priorities: </b>
                                    <ul>
                                        <li>{Variables?.Strategic_Priorities}</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><b>Success Criteria: </b>
                                    <ul>
                                        <li>{Variables?.Success_Criteria}</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div className={Styles.bottom}>
                            <ul>
                                <li><b>OKR Framework: </b>
                                    <ul>
                                        <li>{Variables?.OKR_Framework}</li>
                                    </ul>
                                </li>
                            </ul>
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

export default ObjectivesSM;