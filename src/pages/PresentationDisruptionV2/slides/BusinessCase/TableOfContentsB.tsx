import Styles from "./styles.module.scss"

const TableOfContentsB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsB}`}>
                <div className={Styles.tableList}>
                    <div>
                        <div className={`${Styles.strategy}${Styles.listBorder} ${Styles.listBorder}`}>
                            <ul>
                                <li>3. Executive Summary</li>
                                <li>4. Objectives</li>
                                <li>5. Background & Context</li>
                                <li>6. The Problem We’re Solving</li>
                                <li>7. What Opportunities Lie Ahead</li>
                                <li>8. Evidence That This Will Work</li>
                                <li>9. Where We Stand in the Market</li>
                                <li>10. Exploring the Market</li>
                                <li>12. Risks and How We’ll Manage Them</li>
                                <li>13. What Tech Makes This Possible</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.execution} ${Styles.listBorder} ${Styles.listNoCount}`}>
                        <ul>
                            <li>14. How This Changes the Way We Work</li>
                            <li>15. Who’s Impacted and How</li>
                            <li>16. Oversight That Drives Accountability</li>
                            <li>17. Recommendations</li>
                            <li>18. Making It Happen</li>
                            <li>19. Defining Success</li>
                            <li>20. The Financial Case in Detail</li>
                            <li>21. Questions and Discussion</li>
                            <li>22. Conclusion and Continued Partnership</li>
                            <li>23. Appendix and Backup Slides</li>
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

export default TableOfContentsB;
