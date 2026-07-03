import Styles from "./styles.module.scss";
const audience = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/audience.png";

const socialTrendsChart = {
    type: 'line',
    data: {
        labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Now'],
        datasets: [
            { label: 'LinkedIn', data: [20, 28, 35, 42, 52], borderColor: 'rgb(35,56,73)', backgroundColor: 'rgba(35,56,73,0.1)', tension: 0.4, fill: false },
            { label: 'Instagram', data: [45, 52, 58, 63, 70], borderColor: 'rgb(30,112,160)', backgroundColor: 'rgba(30,112,160,0.1)', tension: 0.4, fill: false },
            { label: 'TikTok', data: [15, 28, 48, 65, 80], borderColor: 'rgb(35,148,174)', backgroundColor: 'rgba(35,148,174,0.1)', tension: 0.4, fill: false },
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

const WhereTheSocialSM = ({ Variables, VisualExplanation }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.WhereTheSocialSM}`} >
        <div className={Styles.wrapper}>
          <div className={Styles.social}>
            <img fetchPriority="high" decoding="async" src={`https://quickchart.io/chart?c=${JSON.stringify(socialTrendsChart)}`} alt="social trends" />
          </div>
          <div className={Styles.audience}>
            <img fetchPriority="high" decoding="async" src={audience} alt="audience" />
          </div>
        </div>
        <div className={Styles.wrapperlist}>
          <div className={Styles.wrapperPoints}>
            <div>
              <ul>
                <li>
                  <b>Platform Shifts: </b>
                  <ul>
                    <li>
                      {Variables?.Platform_Shifts}
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
            <div>
              <ul>
                <li>
                  <b>Consumer Behavior:</b>
                  <ul>
                    <li>{Variables?.Consumer_Behavior}</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
          <div className={Styles.wrapperPoints}>
            <div>
              <ul>
                <li>
                  <b>Strategic Timing:  </b>
                  <ul>
                    <li>{Variables?.Strategic_Timing} </li>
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
  );
};

export default WhereTheSocialSM;
