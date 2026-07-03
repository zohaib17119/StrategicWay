import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const FinancialPerformanceFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Recommendations: </h4>
                <ul>
                    <li>{Variables?.Recommendation_1}</li>
                    <li>{Variables?.Recommendation_2}</li>
                    <li>{Variables?.Recommendation_3}</li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default FinancialPerformanceFP;