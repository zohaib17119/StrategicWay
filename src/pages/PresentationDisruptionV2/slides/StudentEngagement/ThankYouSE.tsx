import { V } from "vitest/dist/chunks/reporters.d.BFLkQcL6";
import Styles from "./styles.module.scss"
const ThankYouSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <h4>{Variables?.Thank_You_Message}</h4>
                    <h4>{Variables?.Website}</h4>
                    <h3>{Variables?.Attribution}</h3>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouSE;