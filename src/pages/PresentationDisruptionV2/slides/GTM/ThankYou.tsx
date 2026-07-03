import Styles from "./styles.module.scss"
const ThankYou = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <h3>www.stretegic.ai</h3>
                    <h4>Prepared by Robi® , your AI Management Consultant™</h4>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYou;