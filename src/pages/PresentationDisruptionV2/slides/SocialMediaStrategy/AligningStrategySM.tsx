import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const AligningStrategySM = ({ Variables }) => {
    console.log("rendering over here", Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy} ${Styles.CustomerBulletContainer} `}>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Summary:</h4>
                <ul>
                    <li>{Variables?.Strategic_Summary}</li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Immediate Actions:</h4>
                <ul>
                    <li>{Variables?.Immediate_Actions}</li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Support Needed:</h4>
                <ul>
                    <li>{Variables?.Support_Needed}</li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AligningStrategySM;