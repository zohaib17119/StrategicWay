import Styles from "./styles.module.scss"
const TailoringMessagesSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.TailoringMessagesSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Segment Types</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--secondary)'}}>
                                <li>{Variables?.Segment_Types}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Core Message</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li>{Variables?.Core_Message}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Format Style</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li>{Variables?.Format_Style}</li>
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
export default TailoringMessagesSM;