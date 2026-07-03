import Styles from "./styles.module.scss"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"
const logo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/student-logo.png"
const QnASF = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}>
                <img fetchPriority="high" decoding="async"style={{width:'7cqw'}} src={logo} alt="logo" />
            </div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img fetchPriority="high" decoding="async"src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>
                    <h2 className={Styles.HeadingTitle}>Interactive Discussion</h2>
                    <div className={`${Styles.QandAMainList} ${Styles.globalScrollBar}`}>
                        <ul>
                            <li>Common Questions: {Variables?.Common_Questions}</li>
                            <li>Math Support: {Variables?.Math_Support}</li>
                            <li>Internship Strategy: {Variables?.Internship_Strategy}</li>
                            <li>Flexibility: {Variables?.Flexibility}</li>
                            <li>Graduate School: {Variables?.Graduate_School}</li>
                            <li>Balance Tips: {Variables?.Balance_Tips}</li>
                            <li>Open Discussion: {Variables?.Open_Discussion}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QnASF;