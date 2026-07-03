import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const AssessmentAndOpportunityPS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li><b>eNPS trends and benchmarks:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Engagement barriers:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Leadership effectiveness gaps:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Experience differences by demographic:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Capability gap overview:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Cultural barriers:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Inconsistencies in experience:</b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>System/process friction points: </b></li>
                        <ul>
                            <li><TooltipCustom content={Variables?.Priority1} icon={<span>{Variables?.Priority1}</span>} /></li>
                        </ul>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AssessmentAndOpportunityPS;