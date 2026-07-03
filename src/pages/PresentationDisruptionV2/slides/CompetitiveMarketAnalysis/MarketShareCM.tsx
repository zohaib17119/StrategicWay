import Styles from "./styles.module.scss"
const market = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/market.png"

const MarketShareCM = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.SummaryOfKey} ${Styles.MarketShareCM} `}>     
                <div className={Styles.SummaryImage}>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingOne}`}>
                        <h3>Top Gainer: </h3>
                        <h4>{Variables?.Top_Gainer}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingTwo}`}>
                        <h3>Strategic Note: </h3>
                        <h4>{Variables?.Top_Decliner}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingThree}`}>
                        <h3>Top Decliner: </h3>
                        <h4>{Variables?.Market_Shift_Insight}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingFour}`}>
                        <h3>Market Shift Insight: </h3>
                        <h4>{Variables?.Strategic_Note}</h4>
                    </div>
                    <img fetchPriority="high" decoding="async"src={market} alt="measure" />
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default MarketShareCM;