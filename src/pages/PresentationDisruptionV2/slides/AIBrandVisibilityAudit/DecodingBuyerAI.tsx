import Styles from "./styles.module.scss"
const DecodingBuyerAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.DefiningTheRightSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{ borderColor: 'var(--secondary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`}>
                            <h3 className={Styles.ChildBoxTitle}>Intent-Rich Phrases:</h3>
                            <ul>
                                <li>{Variables?.BuyerIntentPhrases}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{ borderColor: '#1e70a0',marginLeft:'1cqw' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`} >
                            <h3 style={{ color: '#1e70a0' }} className={Styles.ChildBoxTitle}>Clickthrough & Engagement Signals:</h3>
                            <ul>
                                <li>{Variables?.EngagementSignals}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{ borderColor: 'var(--primary)',marginLeft:'2cqw'  }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`} >
                            <h3 style={{ color: 'var(--primary)' }} className={Styles.ChildBoxTitle}>Funnel Alignment Opportunities:</h3>
                            <ul>
                                <li>{Variables?.ConversionOptimizationAreas}</li>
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
export default DecodingBuyerAI;