import Styles from "./styles.module.scss"
const socialbg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/socialbg.png"

const SocialPlanningSM = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.SummaryOfKey} ${Styles.SocialPlanningSM} `}>     
                <div className={Styles.SummaryImage}>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingOne}`}>
                        <h3>Monthly Themes: </h3>
                        <h4>{Variables?.Monthly_Themes}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingTwo}`}>
                        <h3>Tentpole Moments: </h3>
                        <h4>{Variables?.Tentpole_Moments}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingThree}`}>
                        <h3>Platform Allocation: </h3>
                        <h4>{Variables?.Platform_Allocation}</h4>
                    </div>
                    <img fetchPriority="high" decoding="async"src={socialbg} alt="socialbg" />
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default SocialPlanningSM;