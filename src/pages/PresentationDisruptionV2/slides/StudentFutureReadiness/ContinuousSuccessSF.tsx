import Styles from "./styles.module.scss"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/long-arrow.png"

const ContinuousSuccessSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.KeyAreasSF} ${Styles.ContinuousSuccessSF} `}>
                <div className={Styles.wrap}>
                    <div className={Styles.child}>
                        <img fetchPriority="high" decoding="async"src={arrow} alt="arrow" />
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>1</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>Advisor Functions: {Variables?.Advisor_Functions}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.two}`}>
                            <h5>2</h5>
                            <h4 className={`${Styles.globalScrollBar}`}> Progress Monitoring: {Variables?.Progress_Monitoring}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.third}`}>
                            <h5>3</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>Proactive Support: {Variables?.Proactive_Support}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.four}`}>
                            <h5>4</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>Human Support Triggers:  {Variables?.Human_Support_Triggers}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.five}`}>
                            <h5>5</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>Support Network: {Variables?.Support_Network}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.six}`}>
                            <h5>6</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>Escalation Process: {Variables?.Escalation_Process}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.seven}`}>
                            <h5>7</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>Quality Assurance:  {Variables?.Quality_Assurance}</h4>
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

export default ContinuousSuccessSF;