import Styles from "./styles.module.scss"
const ScopeAndMethodologyCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Scope Definition</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Scope_Definition}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Data Sources</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li>{Variables?.Data_Sources}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Method Used</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li>{Variables?.Method_Used}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Timeframe</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li>{Variables?.Timeframe}</li>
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
export default ScopeAndMethodologyCM;