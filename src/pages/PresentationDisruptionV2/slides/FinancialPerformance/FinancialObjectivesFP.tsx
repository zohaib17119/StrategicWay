import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const FinancialObjectivesFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 1: </h4>
                <ul>
                    <li>In-depth financial performance analysis</li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Focus Areas:</h4>
                <ul>
                    <li>{Variables?.Focus_Area_1}</li>
                    <li>{Variables?.Focus_Area_2}</li>
                    <li>{Variables?.Focus_Area_3}</li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default FinancialObjectivesFP;