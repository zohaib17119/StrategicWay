import Styles from "./styles.module.scss"
const StrategicEdgeAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{height:'100%'}}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle} style={{padding:'0 8.5cqw'}}>Underexploited Visibility Zones</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} style={{paddingRight:'3cqw'}}>
                            <ul>
                                <li>{Variables?.WhiteSpaceAreas}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{height:'100%'}}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle} style={{padding:'0 8.5cqw'}}>Potential Keyword Clusters</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} style={{paddingRight:'3cqw'}}>
                            <ul style={{color:'#1e70a0'}}>
                               <li>{Variables?.KeywordClusters}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{height:'100%'}}>
                        <div className={Styles.ChildBoxTitleBox} style={{flexDirection:'column',backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle} style={{padding:'0 8.5cqw'}}>Recommended Strategic Positioning</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} style={{paddingRight:'3cqw'}}>
                            <ul style={{color:'var(--primary)'}}>
                               <li>{Variables?.PositioningOpportunities}</li>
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
export default StrategicEdgeAI;