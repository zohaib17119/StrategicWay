import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const WeatherAndClimateFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.PerformanceEnablement}  ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Climate Zone Classification
                             </h3>
                            <h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Climate_Zone}
                                            icon={<span>{Variables?.Climate_Zone}</span>}
                                        />
                                    </li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Seasonal Weather Patterns
                            </h3>
                            <h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Seasonal_Trends}
                                            icon={<span>{Variables?.Seasonal_Trends}</span>}
                                        />
                                    </li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }} > 
                                Storm/Disaster Risk Profile
                            </h3>
                            <h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Severe_Weather_Risk}
                                            icon={<span>{Variables?.Severe_Weather_Risk}</span>}
                                        />
                                    </li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }} >
                               Forecast Volatility
                            </h3>
                            <h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Forecast_Variability}
                                            icon={<span>{Variables?.Forecast_Variability}</span>}
                                        />
                                    </li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }} >
                              Operational Impacts
                            </h3>
                            <h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Weather_Operational_Impact}
                                            icon={<span>{Variables?.Weather_Operational_Impact}</span>}
                                        />
                                    </li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}
export default WeatherAndClimateFS;