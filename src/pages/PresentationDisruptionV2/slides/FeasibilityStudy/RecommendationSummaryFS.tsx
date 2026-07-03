import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";
import TooltipCustom from "src/components/common/TooltipCustom"

const RecommendationSummaryFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Best Option: </h4>
                <ul>
                    <li>
                        <TooltipCustom content={Variables?.Selected_Option} icon={<span>{Variables?.Selected_Option}</span>} />
                    </li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Rationale:</h4>
                <ul>
                    <li>
                        <TooltipCustom content={Variables?.Recommendation_Rationale} icon={<span>{Variables?.Recommendation_Rationale}</span>} />
                    </li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Conditions for Success:</h4>
                <ul>
                    <li>
                        <TooltipCustom content={Variables?.Success_Enablers} icon={<span>{Variables?.Success_Enablers}</span>} />
                    </li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Next Steps:</h4>
                <ul>
                    <li>
                        <TooltipCustom content={Variables?.Next_Actions} icon={<span>{Variables?.Next_Actions}</span>} />
                    </li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}

export default RecommendationSummaryFS;