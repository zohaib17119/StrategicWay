import Styles from "./styles.module.scss"

const RootCauseSE = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Top Academic Driver:</h3>
                            <ul>
                                <li>{Variables?.Top_Academic_Driver}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Top Non-Academic Driver: </h3>
                            <ul>
                                <li>{Variables?.Top_Non_Academic_Driver}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Cross-Cutting Barrier: </h3>
                            <ul>
                                <li>{Variables?.Cross_Cutting_Barrier}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Timing Trigger </h3>
                            <ul>
                                <li>{Variables?.Timing_Trigger}</li>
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
export default RootCauseSE;