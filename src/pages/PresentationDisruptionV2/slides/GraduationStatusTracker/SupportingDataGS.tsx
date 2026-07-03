import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const SupportingDataGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}  `}>
                <h4>Supplement 1:  </h4>
                <ul>
                    <li>{Variables?.Supplement_1}</li>
                </ul>
                <h4>Supplement 2:</h4>
                <ul>
                    <li>{Variables?.Supplement_2}</li>
                </ul>
                <h4>Supplement 3:</h4>
                <ul>
                    <li>{Variables?.Supplement_3}</li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default SupportingDataGS;