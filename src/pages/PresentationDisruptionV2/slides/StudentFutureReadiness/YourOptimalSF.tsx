import Styles from "./styles.module.scss"
const recommendations = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/recommendationq.png"
const academic = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/academicq.png"
const career = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/careerq.png"
const income = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/incomeq.png"

const YourOptimalSF = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.YourOptimalSF} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <img fetchPriority="high" decoding="async"src={recommendations} alt="recommendations" />
                            <ul>
                                <li>Primary Recommendation: {Variables?.Primary_Recommendation}</li>
                                <li>Industry Focus: {Variables?.Industry_Focus}</li>
                                <li>Interest Alignment: {Variables?.Interest_Alignment}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <img fetchPriority="high" decoding="async"src={academic} alt="academic" />
                            <ul>
                                <li>Income Potential: {Variables?.Income_Potential}</li>
                                <li>Independence Factor: {Variables?.Independence_Factor}</li>
                                <li>Stability Assurance: {Variables?.Stability_Assurance}</li>
                                <li>Growth Rate: {Variables?.Growth_Rate}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <img fetchPriority="high" decoding="async"src={career} alt="career" />
                            <ul>
                                <li>Academic Strategy: {Variables?.Academic_Strategy}</li>
                                <li>Specialization: {Variables?.Specialization}</li>
                                <li>Program Advantage: {Variables?.Program_Advantage}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <img fetchPriority="high" decoding="async"src={income} alt="income" />
                            <ul>
                                <li>Career Flexibility: {Variables?.Career_Flexibility}</li>
                                <li>Unique Value Proposition: {Variables?.Unique_Value_Proposition}</li>
                                <li>Differentiator 1: {Variables?.Differentiator_1}</li>
                                <li>Differentiator 2: {Variables?.Differentiator_2}</li>
                                <li>Differentiator 3: {Variables?.Differentiator_3}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default YourOptimalSF;