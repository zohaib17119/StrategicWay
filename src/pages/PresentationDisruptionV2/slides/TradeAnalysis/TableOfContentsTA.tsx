import Styles from "./styles.module.scss"

const TableOfContentsTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsCM}`}>
                <div className={Styles.tableList}>
                    <div>
                        <ul>
                            <li>1. Executive Summary</li>
                            <li>2. Target Player Contract Analysis</li>
                            <li>3. Trading Team Situation Assessment</li>
                            <li>4. Acquiring Team Asset Inventory</li>
                            <li>5. Salary Cap Mechanics Overview</li>
                            <li>6. Trade Scenario 1: Direct Two-Team Trade</li>
                            <li>7. Trade Scenario 2: Three-Team Facilitation</li>
                            <li>8. Trade Scenario 3: Expiring Contract Package</li>
                            <li>9. Trade Scenario 4: Future Assets Focus</li>
                            <li>10. Comparable Trade Precedents</li>
                            <li>11. Risk Assessment Matrix</li>
                            <li>12. Timeline & Decision Points</li>
                            <li>13. Strategic Recommendations</li>
                            <li>14. Q&A</li>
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

export default TableOfContentsTA;