import Styles from "./styles.module.scss"

const MostAskedAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.RiskAndB} ${Styles.MostAskedAI}`}> 
                <div className={Styles.mostTable}>
                    <h3>Most Frequent Industry Queries & Search Volume</h3>    
                    <table>
                        <tr className={Styles.firstRow}>
                            <td className={Styles.thirdCol}>Prompts:{Variables?.TopQuestions}</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola}`}>Volume:{Variables?.QueryVolume}</td>
                            <td >LLM Response:{Variables?.AIQueryFrequency}</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>Other Mentioned Brands</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>Unique Sources</td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}Does my insurance cover glasses or lenses?</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola}`}>{Variables?.List_Of_Actions}74K</td>
                            <td className={`${Styles.midCol}`} >{Variables?.Link_To_Insights_Strategy} "To check your vision coverage, you can log into your insurance provider’s member portal. Most plans will list whether glasses, exams, or lenses are…"</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 1</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 3</td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}Can I renew my eye exam online?</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola}`}>{Variables?.List_Of_Actions}49.5K</td>
                            <td className={`${Styles.midCol}`} >{Variables?.Link_To_Insights_Strategy} "To check your vision coverage, you can log into your insurance provider’s member portal. Most plans will list whether glasses, exams, or lenses are…"</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 1</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 10</td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}Where can I find affordable progressive lenses?</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola}`}>{Variables?.List_Of_Actions}22.2K</td>
                            <td className={`${Styles.midCol}`} >{Variables?.Link_To_Insights_Strategy} "To check your vision coverage, you can log into your insurance provider’s member portal. Most plans will list whether glasses, exams, or lenses are…"</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 11</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 3</td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}Do blue light glasses actually work?</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola}`}>{Variables?.List_Of_Actions}9.9K</td>
                            <td className={`${Styles.midCol}`} >{Variables?.Link_To_Insights_Strategy} "To check your vision coverage, you can log into your insurance provider’s member portal. Most plans will list whether glasses, exams, or lenses are…"</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 2</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 5</td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}How can I measure my pupillary distance at home?</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola}`}>{Variables?.List_Of_Actions}9.9K</td>
                            <td className={`${Styles.midCol}`} >{Variables?.Link_To_Insights_Strategy} "To check your vision coverage, you can log into your insurance provider’s member portal. Most plans will list whether glasses, exams, or lenses are…"</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 8</td>
                            <td className={`${Styles.thirdCol} ${Styles.thirdCola} ${Styles.thirdColb}`}>{Variables?.Execution_Steps} 10</td>
                        </tr>          
                    </table>
                </div>  
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default MostAskedAI;