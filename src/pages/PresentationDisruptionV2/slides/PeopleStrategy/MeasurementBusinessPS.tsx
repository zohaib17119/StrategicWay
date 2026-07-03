import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const measurement = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/measurement.png"

const MeasurementBusinessPS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.valueProposition} ${Styles.MeasurementBusiness}  `}>  
                <div className={Styles.valueImgWrap}>
                    <div className={`${Styles.Visibilitylist} ${Styles.globalScrollBar}`}>
                        <div>
                            <ul>
                                <li> <b> eNPS trend: </b>  
                                    <ul>
                                        <li><TooltipCustom content={Variables?.eNPS_Score} icon={<span>{Variables?.eNPS_Score}</span>} /></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b> Cultural KPI tracking: </b>  
                                    <ul>
                                        <li><TooltipCustom content={Variables?.CulturalMetric1} icon={<span>{Variables?.CulturalMetric1}</span>} /></li>
                                        <li><TooltipCustom content={Variables?.CulturalMetric2} icon={<span>{Variables?.CulturalMetric2}</span>} /></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b>Business KPIs influenced: </b>  
                                    <ul>
                                        <li><TooltipCustom content={Variables?.Outcome1} icon={<span>{Variables?.Outcome1}</span>} /></li>
                                        <li><TooltipCustom content={Variables?.Outcome2} icon={<span>{Variables?.Outcome2}</span>} /></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b> ROI calculation method: </b>  
                                    <ul>
                                        <li><TooltipCustom content={Variables?.ROI_Methodology} icon={<span>{Variables?.ROI_Methodology}</span>} /></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b> Data sources integrated: </b>  
                                    <ul>
                                        <li><TooltipCustom content={Variables?.Source1} icon={<span>{Variables?.Source1}</span>} /></li>
                                        <li><TooltipCustom content={Variables?.Source2} icon={<span>{Variables?.Source2}</span>} /></li>
                                        <li><TooltipCustom content={Variables?.Source3} icon={<span>{Variables?.Source3}</span>} /></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <img src={measurement} alt="measurement" />
                    </div>
                </div>   

            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default MeasurementBusinessPS;