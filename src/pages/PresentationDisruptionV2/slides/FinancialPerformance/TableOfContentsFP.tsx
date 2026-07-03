import Styles from "./styles.module.scss"

const TableOfContentsFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsSM} ${Styles.TableOfContentsSE}`}>
                <div className={Styles.tableList}>
                    <div className={`${Styles.execution} ${Styles.listBorder} ${Styles.listNoCount}`}>
                        <ul>
                            <li>1.<b> Slide  3 - </b> Executive Summary</li>
                            <li>2.<b> Slide  4 - </b> Financial Performance Overview & Objectives</li>
                            <li>3.<b> Slide  5 - </b> Streamlining Operations</li>
                            <li>4.<b> Slide  6 - </b> Projected Financial Outcomes</li>
                            <li>5.<b> Slide  7 - </b> Expanding Market Reach</li>
                            <li>6.<b> Slide  8 - </b> Identifying Cost-Saving Measures</li>
                            <li>7.<b> Slide  9 - </b> Exploring Investment Opportunities</li>
                            <li>8.<b> Slide 10 - </b> Scenario Analysis for Financial Impact</li>
                            <li>9.<b> Slide 11 - </b> Risk Assessment</li>
                            <li>10.<b> Slide 12 - </b> Market Entry Timeline</li>
                            <li>11.<b> Slide 13 - </b> Exit Strategy Options</li>
                            <li>12.<b> Slide 14 - </b> Compliance Considerations</li>
                            <li>13.<b> Slide 15 - </b> Financial Performance Analysis Conclusion</li>
                            <li>14.<b> Slide 16 - </b> Q&amp;A</li>
                            <li>15.<b> Slide 17 - </b> Thank You</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TableOfContentsFP;
