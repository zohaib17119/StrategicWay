import Styles from "./styles.module.scss"
const ThankYouSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>{Variables.Closing_Message}</h2>
                    <h4>{Variables.URL}</h4>
                    <h3>{Variables.Author_Credit}</h3>
                    <h3>{Variables.Client_Name}</h3>
                </div>
                <div className={Styles.Thankyou_Bottom_Color}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouSM;