import Styles from "./styles.module.scss"

const ExecutiveSummary = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                
                <div>
                    <h3>Company Snapshot</h3>
                    <ul>
                        <li>{Variables?.Company_Snapshot}</li>
                    </ul>
                </div>
                <div>
                    <h3>Dicision Maker(s)</h3>
                    <ul>
                        <li>{Variables?.Decision_Maker}</li>
                    </ul>
                </div>
                <div>
                    <h3>Business Priorities</h3>
                    <ul>
                        <li>{Variables?.Client_Objectives}</li>
                    </ul>
                </div>
                <div>
                    <h3>Competitive Positioning</h3>
                    <ul>
                        <li>{Variables?.Meeting_Objectives}</li>
                    </ul>
                </div>
                <div>
                    <h3>Meeting Objective:</h3>
                    <ul>
                        <li>{Variables?.Meeting_Goal}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummary;