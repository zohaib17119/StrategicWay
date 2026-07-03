import Styles from "./styles.module.scss"

const AppendixBAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Peer Selection Criteria</li>
                        <ul>
                            <li>{Variables?.Focus1}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Visibility Score Normalization Model</li>
                        <ul>
                            <li>{Variables?.Focus2}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Data Calibration Approach</li>
                        <ul>
                            <li>{Variables?.Focus3}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Sources for Competitive Data</li>
                        <ul>
                            <li>{Variables?.Focus4}</li>
                        </ul>
                    </ul>
                </div>
                
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AppendixBAI;