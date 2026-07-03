import Styles from "./styles.module.scss"
const form = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/form.png"
const voice = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/voice.png"
const text = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/text.png"

const MaintainingVoiceSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM } ${Styles.MaintainingVoiceSM }  ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={form} alt="form" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Format Types</h3>
                                    <ul>
                                        <li>{Variables?.Format_Types}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{borderColor:'#1e70a0',width:'98.6%',marginLeft:'1cqw'}}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={voice} alt="voice" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3 style={{color:'#1e70a0'}}>Voice Tuning Tips</h3>
                                    <ul style={{color:'#1e70a0'}}>
                                        <li> {Variables?.Voice_Tuning_Tips}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox} style={{borderColor:'var(--primary)',width:'97.2%',marginLeft:'2cqw'}}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={text} alt="text" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3 style={{color:'var(--primary)'}}>Visual + Text Balance</h3>
                                    <ul style={{color:'var(--primary)'}}>
                                        <li> {Variables?.Visual_Text_Balance}</li>
                                    </ul>
                                </div>
                            </div>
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
export default MaintainingVoiceSM;