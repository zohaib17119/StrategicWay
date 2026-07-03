import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const ThankYouME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <h4><TooltipCustom content={Variables?.Website} icon={<span>{Variables?.Website}</span>} /></h4>
                    <h3><TooltipCustom content={Variables?.Attribution} icon={<span>{Variables?.Attribution}</span>} /></h3>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouME;