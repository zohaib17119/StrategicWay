import Styles from "./styles.module.scss"
const circle = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/circleImg.png"

const TargetPlayerTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Season</td>
                        <td className={Styles.thirdCol}>Base Salary</td>
                        <td className={Styles.thirdCol}>Guaranteed</td>
                        <td className={Styles.thirdCol}>Non-Guaranteed</td>
                        <td className={Styles.thirdCol}>Key Provisions</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Year_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Salary_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Guaranteed_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.NonGuaranteed_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Provisions_1}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Year_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Salary_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Guaranteed_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.NonGuaranteed_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Provisions_2}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Year_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Salary_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Guaranteed_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.NonGuaranteed_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Provisions_3}</td>
                    </tr>
                </table>
                <div className={Styles.bottomContainer}>
                    <div className={Styles.circleImg}>
                        <img src={circle} alt="circle image" />
                    </div>
                    <ul>
                        <li>{Variables?.Risk_Factor_1}</li>
                        <li>{Variables?.Risk_Factor_2}</li>
                        <li>{Variables?.Risk_Factor_3}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TargetPlayerTA;