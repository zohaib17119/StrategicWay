import Styles from "./styles.module.scss"
const ThankYouPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank you for joining today’s session</h2>
                    <h3>Prepared by Robi® , your AI Management Consultant™</h3>
                    <h4>www.stretegic.ai</h4>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouPS;