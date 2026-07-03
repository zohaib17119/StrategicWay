import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ExecutiveSummarySB = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity}`}>     
                <ul>
                    <li><b>Takeaway 1: </b> <TooltipCustom content={`${Variables?.Takeaway_1} - Solution: ${Variables?.Solution_1}`} icon={<span>{Variables?.Takeaway_1}</span>} />
                        <ul>
                            <li><b>Solution 1: </b> <TooltipCustom content={Variables?.Solution_1} icon={<span>{Variables?.Solution_1}</span>} /></li>
                        </ul>
                    </li>
                </ul>
                <ul>
                    <li><b>Takeaway 2: </b> <TooltipCustom content={`${Variables?.Takeaway_2} - Solution: ${Variables?.Solution_2}`} icon={<span>{Variables?.Takeaway_2}</span>} />
                        <ul>
                            <li><b> Solution 2: </b> <TooltipCustom content={Variables?.Solution_2} icon={<span>{Variables?.Solution_2}</span>} /></li>
                        </ul>
                    </li>
                </ul>
                <ul>
                    <li><b>Takeaway 3: </b> <TooltipCustom content={`${Variables?.Takeaway_3} - Solution: ${Variables?.Solution_3}`} icon={<span>{Variables?.Takeaway_3}</span>} />
                        <ul>
                            <li><b> Solution 3: </b> <TooltipCustom content={Variables?.Solution_3} icon={<span>{Variables?.Solution_3}</span>} /></li>
                        </ul>
                    </li>
                </ul>
                <ul>
                    <li><b>Summary Line: </b> <TooltipCustom content={Variables?.Summary_Line} icon={<span>{Variables?.Summary_Line}</span>} /></li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummarySB;