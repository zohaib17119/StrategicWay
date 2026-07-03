import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ExecutiveSummaryPS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BulletContainerMB}`}>     
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.Priority1} icon={<span><b>Strategic priorities: </b> {Variables?.Priority1}, {Variables?.Priority2}, {Variables?.Priority3}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.CulturalPillar1} icon={<span><b>Culture pillars: </b> {Variables?.CulturalPillar1}, {Variables?.CulturalPillar2}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.BusinessImpactSummary} icon={<span><b>Business alignment highlights: </b> {Variables?.BusinessImpactSummary}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.TalentFocus1} icon={<span><b>Talent initiatives: </b> {Variables?.TalentFocus1}, {Variables?.TalentFocus2}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummaryPS;