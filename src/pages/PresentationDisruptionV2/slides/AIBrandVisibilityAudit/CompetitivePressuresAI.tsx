import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/targetedai.png"

const CompetitivePressuresAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'1cqw'}}>
                    <div className={`${Styles.ChildBoxWrapLeft} p-2 rounded`} style={{width:'40%',gap:'2cqw',backgroundColor:'var(--playerTableRowColor'}}>
                        <div className={`${Styles.ChildBox} bg-white`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Aggressive Competitor Plays: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.CompetitiveMoves}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Competitive Response Gap:</h3>
                                <h4 className={`graphik-reg`}>{Variables?.ActionGaps}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxWrapRight} p-0`} style={{width:'60%'}}>
                        <div className={`${Styles.ChildBox} border-0 justify-content-between`}>
                            <div>
                                <h4 className="m-0 ps-2 text-start"><b>Targeted AI Keywords or Phrases:</b></h4>
                                <h4 className="m-0 ps-2 text-start">{Variables?.KeywordTargets}</h4>
                            </div>
                            <div>
                                <img style={{width:"50cqw"}} className="ms-2" src={who} alt="who" />
                            </div>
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
export default CompetitivePressuresAI;