import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const KeywordRanking = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.KeywordRanking}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.firstcol}>Keyword Type</td>
                        <td>Keyword Example</td>
                        <td>Search Volume</td>
                        <td>Current Rank</td>
                        <td>Priority</td>
                        <td>Recommended Action</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Market Segment</td>
                        <td>{Variables?.Keyword_MarketSegment}</td>
                        <td>{Variables?.SearchVolume_MarketSegment}</td>
                        <td>{Variables?.Rank_MarketSegment}</td>
                        <td>{Variables?.Priority_MarketSegment}</td>
                        <td>{Variables?.Action_MarketSegment}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Customer-Defining</td>
                        <td>{Variables?.Keyword_Customer}</td>
                        <td>{Variables?.SearchVolume_Customer}</td>
                        <td>{Variables?.Rank_Customer}</td>
                        <td>{Variables?.Priority_Customer}</td>
                        <td>{Variables?.Action_Customer}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Branded</td>
                        <td>{Variables?.Keyword_Branded}</td>
                        <td>{Variables?.SearchVolume_Branded}</td>
                        <td>{Variables?.Rank_Branded}</td>
                        <td>{Variables?.Priority_Branded}</td>
                        <td>{Variables?.Action_Branded}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Competitor</td>
                        <td>{Variables?.Keyword_Competitor}</td>
                        <td>{Variables?.SearchVolume_Competitor}</td>
                        <td>{Variables?.Rank_Competitor}</td>
                        <td>{Variables?.Priority_Competitor}</td>
                        <td>{Variables?.Action_Competitor}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Geo-Targeted</td>
                        <td>{Variables?.Keyword_Geo}</td>
                        <td>{Variables?.SearchVolume_Geo}</td>
                        <td>{Variables?.Rank_Geo}</td>
                        <td>{Variables?.Priority_Geo}</td>
                        <td>{Variables?.Action_Geo}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Mid-Tail</td>
                        <td>{Variables?.Keyword_MidTail}</td>
                        <td>{Variables?.SearchVolume_MidTail}</td>
                        <td>{Variables?.Rank_MidTail}</td>
                        <td>{Variables?.Priority_MidTail}</td>
                        <td>{Variables?.Action_MidTail}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Long-Tail</td>
                        <td>{Variables?.Keyword_LongTail}</td>
                        <td>{Variables?.SearchVolume_LongTail}</td>
                        <td>{Variables?.Rank_LongTail}</td>
                        <td>{Variables?.Priority_LongTail}</td>
                        <td>{Variables?.Action_LongTail}</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol}>Primary Target</td>
                        <td>{Variables?.Keyword_Primary}</td>
                        <td>{Variables?.SearchVolume_Primary}</td>
                        <td>{Variables?.Rank_Primary}</td>
                        <td>{Variables?.Priority_Primary}</td>
                        <td>{Variables?.Action_Primary}</td>
                    </tr>
                </table>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default KeywordRanking;