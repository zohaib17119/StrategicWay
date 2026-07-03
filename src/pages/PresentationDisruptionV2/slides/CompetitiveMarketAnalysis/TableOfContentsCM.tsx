import Styles from "./styles.module.scss"

const TableOfContentsCM = ({Variables}) => {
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
                            <li>2. Objectives</li>
                            <li>3. Key Strategic Questions</li>
                            <li>4. Scope & Methodology</li>
                            <li> 5. Market Size & Growth</li>
                            <li> 6. Market Share Evolution</li>
                            <li> 7. Pricing Analysis Comparison</li>
                            <li> 8. Customer Segmentation & Preferences</li>
                            <li> 9. Geographic Market Breakdown</li>
                            <li> 10. Industry Value Chain Analysis</li>
                            <li> 11. Regulatory Environment Impact</li>
                            <li> 12. Technology & Innovation Benchmark</li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li> 13. Brand Perception & Share of Voice</li>
                            <li> 14. Channel & GTM Strategy Comparison</li>
                            <li> 15. Competitive Landscape Overview</li>
                            <li> 16. Benchmark Comparison</li>
                            <li> 17. SWOT or Strategic Positioning</li>
                            <li> 18. Key Findings</li>
                            <li> 19. Recommendations & Strategic Actions</li>
                            <li> 20. Q&A</li>
                            <li> 21. Thank You</li>
                            <li> 22. Appendix / Data Index</li>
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

export default TableOfContentsCM;