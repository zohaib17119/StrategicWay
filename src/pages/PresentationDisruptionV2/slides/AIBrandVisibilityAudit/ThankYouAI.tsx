import Styles from "./styles.module.scss"
const ThankYouAI = ({ Variables }) => {
    console.log("VariablesVariablesVariablesVariables",Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <h4>{Variables?.Focus1}</h4>
                    <h4>{Variables?.Focus2}</h4>
                    <h3>{Variables?.Focus3}</h3>
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouAI;