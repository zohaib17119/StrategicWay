import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const measure = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/measure.png"

const MeasuringImpactSB = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.SummaryOfKey} ${Styles.MeasuringImpactSB} `}>     
                <div className={Styles.SummaryImage}>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingOne}`}>
                        <h3>Metric 1: </h3>
                        <h4><TooltipCustom content={Variables?.Metric_1} icon={<span>{Variables?.Metric_1}</span>} /></h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingTwo}`}>
                        <h3>Metric 2: </h3>
                        <h4><TooltipCustom content={Variables?.Metric_2} icon={<span>{Variables?.Metric_2}</span>} /></h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingThree}`}>
                        <h3>Metric 3: </h3>
                        <h4><TooltipCustom content={Variables?.Metric_3} icon={<span>{Variables?.Metric_3}</span>} /></h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingFour}`}>
                        <h3>Metric 4: </h3>
                        <h4><TooltipCustom content={Variables?.Metric_4} icon={<span>{Variables?.Metric_4}</span>} /></h4>
                    </div>
                    <img fetchPriority="high" decoding="async"src={measure} alt="measure" />
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default MeasuringImpactSB;