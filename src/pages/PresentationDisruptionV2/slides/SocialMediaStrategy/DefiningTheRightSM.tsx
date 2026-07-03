import Styles from "./styles.module.scss"
const DefiningTheRightSM = ({ Variables }) => {
    
   
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.DefiningTheRightSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--secondary)' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Voice Principles</h3>
                            <ul>
                                <li>{Variables?.Voice_Principles}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: '#1e70a0' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{ color: '#1e70a0' }} className={Styles.ChildBoxTitle}>Examples</h3>
                            <ul>
                                <li>{Variables?.Examples}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{ color: 'var(--primary)' }} className={Styles.ChildBoxTitle}>Channel Adjustments</h3>
                            <ul>
                                <li>{Variables?.Channel_Adjustments}</li>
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
export default DefiningTheRightSM;