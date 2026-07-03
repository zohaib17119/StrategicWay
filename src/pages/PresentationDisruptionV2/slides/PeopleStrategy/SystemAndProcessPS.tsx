import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const SystemAndProcessPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Pain points flagged most frequently</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.SystemPain1} icon={<span>{Variables?.SystemPain1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.SystemPain2} icon={<span>{Variables?.SystemPain2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Experience quotes</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.ProcessQuote1} icon={<span>{Variables?.ProcessQuote1}</span>} /></li>
                               <li><TooltipCustom content={Variables?.ProcessQuote2} icon={<span>{Variables?.ProcessQuote2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--dark-primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Improvement opportunity</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.TopFixOpportunity} icon={<span>{Variables?.TopFixOpportunity}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Improvement opportunity</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.TimeImpactPerEmployee} icon={<span>{Variables?.TimeImpactPerEmployee}</span>} /></li>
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
export default SystemAndProcessPS;