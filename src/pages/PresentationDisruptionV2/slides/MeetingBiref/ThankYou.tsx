import Styles from "./styles.module.scss"
const ThankYou = ({ Variables, Logo }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <h3>Together, we can empower <span> {Variables?.Client_Name} </span> to become a leader in AI-driven transformation.</h3>
                    <h3><span> {Variables?.Client_Name} </span></h3>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYou;