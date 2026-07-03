import Styles from "./styles.module.scss"

const keywoord = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/keyworddifficulty.png"
const aianswer = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/aianswer.png"
const strategickeyword = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strategickeyword.png"

const RankingDifficultyAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.AuditScopeAI} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg} >
                            <img style={{width:'10cqw'}} src={keywoord} alt="keywoord" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} > Keyword Difficulty Index:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.KeywordDifficulty}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg}>
                            <img style={{width:'10cqw'}} src={aianswer} alt="aianswer" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--dark-primary)'}}>AI Answer Rate:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.AIAnswerFrequency}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--white)'}}>
                        <div className={Styles.ChildBoximg}>
                            <img style={{width:'10cqw'}} src={strategickeyword} alt="strategickeyword" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Strategic Keyword Gaps: </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.LowCompetitionOpportunities}</li>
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
export default RankingDifficultyAI