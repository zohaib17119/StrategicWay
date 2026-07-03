import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const StrategicObjectives = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.withOutBulletContainer}`}>
                <h2>Focus Areas:</h2>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 1: {Variables?.Objective1}</h4>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 2: {Variables?.Objective2}</h4>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 3: {Variables?.Objective3}</h4>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default StrategicObjectives;