import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const StrategicTalentPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicTalent}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Segmentation dimensions</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.SegmentationDimension1} icon={<span>{Variables?.SegmentationDimension1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.SegmentationDimension2} icon={<span>{Variables?.SegmentationDimension2}</span>} /></li>
                                <li><TooltipCustom content={Variables?.SegmentationDimension3} icon={<span>{Variables?.SegmentationDimension3}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Target personas</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Persona1} icon={<span>{Variables?.Persona1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Persona2} icon={<span>{Variables?.Persona2}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Persona3} icon={<span>{Variables?.Persona3}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Experience drivers by persona</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.EngagementDriverPersona1} icon={<span>{Variables?.EngagementDriverPersona1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.EngagementDriverPersona2} icon={<span>{Variables?.EngagementDriverPersona2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Personalization model</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.ExperiencePersonalizationModel} icon={<span>{Variables?.ExperiencePersonalizationModel}</span>} /></li>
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
export default StrategicTalentPS;