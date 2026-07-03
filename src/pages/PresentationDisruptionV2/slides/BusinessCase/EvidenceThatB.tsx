import { FaQuoteRight } from "react-icons/fa6";
import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/evidence.png"
const EvidenceThatB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EvidenceThatB} ${Styles.WhoWeSM} ${Styles.RetentionRiskSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <h3 className=" graphik-reg">{Variables?.Adoption_Pilot_Results}</h3>
                            <h4 style={{marginTop:'1cqw'}}>{Variables?.Analyst_Or_Industry_Support}</h4>
                            <img fetchPriority="high" decoding="async"style={{width:'41cqw',marginTop:'0.1cqw'}} src={who} alt="who" />
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}><FaQuoteRight /></h3>
                                <ul>
                                    <li>{Variables?.Voice_Of_Customer}</li>
                                </ul>
                                <h4 className="text-right">{Variables?.Insert_customer_bio} [Insert customer bio]</h4>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none',marginLeft:'auto' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}><FaQuoteRight /></h3>
                                <ul>
                                    <li>{Variables?.Voice_Of_Customer}</li>
                                </ul>
                                <h4 className="text-right">{Variables?.Insert_customer_bio}</h4>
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
export default EvidenceThatB;