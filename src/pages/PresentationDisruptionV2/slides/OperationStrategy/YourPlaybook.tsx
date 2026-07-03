import Styles from "./styles.module.scss"

const YourPlaybook = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer}`}>     
                <div>
                    <ul>
                        <li><b>Centralize Goals with OKRs</b> – {Variables?.PlaybookStep1 || 'Align teams using shared, measurable targets.'}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Activate Real-Time Dashboards</b> – {Variables?.PlaybookStep2 || 'Let every function monitor progress live.'}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Automate Execution Paths</b> – {Variables?.PlaybookStep3 || 'Use workflows to reduce friction and human error.'}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Enable Continuous Learning</b> – {Variables?.PlaybookStep4 || 'Embed adaptive development aligned to business goals.'}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Drive Strategic Campaigns</b> – {Variables?.PlaybookStep5 || 'Unite marketing, brand, and culture in every initiative.'}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default YourPlaybook;