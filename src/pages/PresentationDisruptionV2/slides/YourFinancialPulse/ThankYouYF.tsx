import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const ThankYouYF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <h4>www.stretegic.ai</h4>
                    <h3>Prepared by Robi® , your AI Management Consultant™</h3>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouYF;