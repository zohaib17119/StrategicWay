import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const StrategicTalentSegmentationPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.StrategicRecommendations} ${Styles.MarketingStrategy}  ${Styles.StrategicTalentSegmentation} ${Styles.PeopleEngagement} `}>
                <h4 className="mb-1">Segmentation dimensions:</h4>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxtext} >
                            <h3>{Variables?.SegmentationDimension1}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'#1e70a0'}}>
                        <div className={Styles.ChildBoxtext} >
                            <h3>{Variables?.SegmentationDimension2}</h3>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--secondary)'}}>
                        <div className={Styles.ChildBoxtext} >
                            <h3>{Variables?.SegmentationDimension3}</h3>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWraperborder}`}>
                    <div className={Styles.borderBoxWrapleft}>
                        <h4>Target personas:</h4>
                        <div className={Styles.borderBoxWrap}>
                            <div className={Styles.borderBox}>
                                <h4><TooltipCustom content={Variables?.Persona1} icon={<span>{Variables?.Persona1}</span>} /></h4>
                            </div>
                            <div className={Styles.borderBox}>
                                <h4><TooltipCustom content={Variables?.Persona2} icon={<span>{Variables?.Persona2}</span>} /></h4>
                            </div>
                            <div className={Styles.borderBox}>
                                <h4><TooltipCustom content={Variables?.Persona3} icon={<span>{Variables?.Persona3}</span>} /></h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.borderBoxWrapright} ${Styles.borderBoxWraprightBottom}`}>
                        <h4>Experience drivers by persona:</h4>
                        <div className={Styles.borderBoxrightWrap}>
                            <div className={Styles.borderBox}>
                                <h4><TooltipCustom content={Variables?.EngagementDriverPersona1} icon={<span>{Variables?.EngagementDriverPersona1}</span>} /></h4>
                            </div>
                            <div className={Styles.borderBox}>
                                <h4><TooltipCustom content={Variables?.EngagementDriverPersona2} icon={<span>{Variables?.EngagementDriverPersona2}</span>} /></h4>
                            </div>
                        </div>
                        <div className={`${Styles.borderBoxWraprightBottom}`}>
                            <h4>Personalization model:</h4>
                            <div className={Styles.borderBoxrightWrap}>
                                <div className={Styles.borderBox}>
                                    <h4><TooltipCustom content={Variables?.ExperiencePersonalizationModel} icon={<span>{Variables?.ExperiencePersonalizationModel}</span>} /></h4>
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
export default StrategicTalentSegmentationPS;