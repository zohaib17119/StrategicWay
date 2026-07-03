import Styles from "./styles.module.scss"
const PeerBenchmarkingFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.PeerBenchmarkingFP} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:"1cqw"}}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} style={{overflow:'hidden'}}>
                            <h3 className={Styles.ChildBoxTitle} style={{height:'12cqh',gap:'1cqw'}} >
                                Benchmark Peer Set
                             </h3>
                            <h4>
                                <ul>
                                    <li>{Variables?.BenchmarkGroup}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} style={{overflow:'hidden'}}>
                            <h3 className={Styles.ChildBoxTitle} style={{height:'12cqh',gap:'1cqw'}} >
                                Revenue Comparison
                            </h3>
                            <h4>
                                <ul>
                                    <li>{Variables?.PeerRevenue}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} style={{overflow:'hidden'}}>
                            <h3 className={Styles.ChildBoxTitle} style={{height:'12cqh',gap:'1cqw'}}  > 
                                Margin Comparison
                            </h3>
                            <h4>
                                <ul>
                                    <li>{Variables?.PeerMargins}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} style={{overflow:'hidden'}}>
                            <h3 className={Styles.ChildBoxTitle} style={{height:'12cqh',gap:'1cqw'}}  >
                                Efficiency Comparison
                            </h3>
                            <h4>
                                <ul>
                                    <li>{Variables?.PeerEfficiency}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} style={{overflow:'hidden'}}>
                            <h3 className={Styles.ChildBoxTitle} style={{height:'12cqh',gap:'1cqw'}}  >
                                Strategic Positioning
                            </h3>
                            <h4>
                                <ul>
                                    <li>{Variables?.BenchmarkNarrative}</li>
                                </ul>
                            </h4>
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
export default PeerBenchmarkingFP;