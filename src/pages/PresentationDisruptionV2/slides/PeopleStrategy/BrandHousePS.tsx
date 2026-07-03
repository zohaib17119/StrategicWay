import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/iconic.png"

const BrandHousePS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BrandHouse}`}>
                <div className={Styles.BoxesWrap}>
                    <div className={Styles.Boxleft}>
                        <h2>The Acme Co </h2>
                        <h2 style={{color:"var(--primary)"}}>Brand House</h2>
                    </div>
                    <div className={Styles.Boxmiddle}>
                        <h4>
                            <span>Who</span> the Enterprise seeks to inspire
                        </h4>
                        <div className={Styles.BoxmiddleInner}>
                            <h4>STRATEGIC TARGET [CONTENT] </h4>
                            <h4>DESIGN PERSONA [CONTENT] </h4>
                        </div>
                    </div>
                    <div className={Styles.Boxright}>
                        <div className={Styles.BoxmiddleInner}>
                            <h4> CORE VALUE </h4>
                            <h5><TooltipCustom content={Variables?.CoreValues} icon={<span>{Variables?.CoreValues}</span>} /></h5>
                        </div>
                        <div className={Styles.BoxmiddleInner}>
                            <h4> PURPOSE </h4>
                            <h5><TooltipCustom content={Variables?.BrandPurpose} icon={<span>{Variables?.BrandPurpose}</span>} /></h5>
                        </div>
                        <div className={Styles.BoxmiddleInner}>
                            <h4>BELIEFS </h4>
                            <h5> [CONTENT] </h5>
                        </div>
                        <div className={Styles.BoxmiddleInner}>
                            <h4> MISSION</h4>
                            <h5> [CONTENT] </h5>
                        </div>
                        <div className={Styles.BoxmiddleInnerFlex}>
                            <div className={Styles.Boxmiddleleft}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.BenefitPillar1} icon={<span>{Variables?.BenefitPillar1}</span>} /></li>
                                    <li><TooltipCustom content={Variables?.BenefitPillar2} icon={<span>{Variables?.BenefitPillar2}</span>} /></li>
                                    <li><TooltipCustom content={Variables?.BenefitPillar3} icon={<span>{Variables?.BenefitPillar3}</span>} /></li>
                                </ul>
                            </div>
                            <div className={Styles.Boxmiddlemiddle}>
                                <h4> PROMISE </h4>
                                <h5><TooltipCustom content={Variables?.EVP_Promise} icon={<span>{Variables?.EVP_Promise}</span>} /></h5>
                                <h4> BENEFIT PILLARS </h4>
                            </div>
                            <div className={Styles.Boxmiddleright} style={{backgroundColor:"white"}}>
                                <h4> What the Enterprise promises </h4>
                            </div>
                        </div>
                        <div className={Styles.BoxmiddleInner}>
                            <h4> BRAND PERSONALITY </h4>
                            <h5><TooltipCustom content={Variables?.BrandPersonality} icon={<span>{Variables?.BrandPersonality}</span>} /></h5>
                        </div>
                        <div className={`${Styles.BoxmiddleInner} ${Styles.BoxmiddleInnerimg}`}>
                            <h4> ICONIC ASSETS </h4>
                            <img src={icon} alt="icon" />
                        </div>
                        <div className={Styles.BoxmiddleInner}>
                            <h5> How the Enterprise shows up </h5>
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

export default BrandHousePS;