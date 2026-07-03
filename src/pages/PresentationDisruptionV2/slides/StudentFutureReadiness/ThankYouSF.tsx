import Styles from "./styles.module.scss"
const logo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/student-logo.png"
const ThankYouSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.ThankyouMain}>
                <hr />
                <div className={Styles.ThankyouContent}>
                    <h2>Thank You</h2>
                    <img fetchPriority="high" decoding="async"style={{width:'16cqw'}} src={logo} alt="logo" />
                </div>
                <div className={Styles.ThankyouBottomColor}>
                </div>
            </div>
        </div>
    )
}
export default ThankYouSF;