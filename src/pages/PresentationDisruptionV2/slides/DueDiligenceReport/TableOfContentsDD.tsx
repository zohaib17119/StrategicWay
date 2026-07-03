import Styles from "./styles.module.scss"

const TableOfContentsDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsDD}`}>
                <div className={Styles.tableList}>
                    <div>
                        <div className={`${Styles.insight} ${Styles.listBorder}`}>
                            <h3>INSIGHTS</h3>
                            <ul>
                                <li>3. Executive Summary</li>
                                <li>4. Investment Thesis</li>
                                <li>5. Company Overview</li>
                                <li>6. Business Model Overview</li>
                                <li>7. Market Overview</li>
                                <li>8. Market Segmentation & TAM Analysis</li>
                                <li>9. Competitive Landscape Overview</li>
                                <li>10. SWOT Analysis</li>
                                <li>11. Market Fit & Product Positioning</li>
                                <li>12. Revenue Model and Monetization Strategy</li>
                                <li>13. Financial Overview Snapshot</li>
                                <li>14. Unit Economics Breakdown</li>
                                <li>15. Customer Concentration Risk</li>
                            </ul>
                        </div>

                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <h3>STRATEGY</h3>
                            <ul>
                                <li>16. Cost Structure Analysis</li>
                                <li>17. Cohort Retention Trends</li>
                                <li>18. Operating Leverage and Scalability</li>
                                <li>19. Capital Structure and Debt Profile</li>
                                <li>20. Burn Rate and Runway Forecast</li>
                                <li>21. Financial Forecast (3–5 Year Outlook)</li>
                                <li>22. Risk Exposure Mapping</li>
                                <li>23. Regulatory and Legal Review</li>
                                <li>24. Valuation and Deal Structure Options</li>
                                <li>25. Summary of Findings and Next Steps</li>
                                <li>26. Integration Planning and Post-Acquisition Synergies</li>
                                <li>27. Scenario Modeling and Sensitivity Analysis</li>
                            </ul>
                        </div>
                    </div>

                    <div>
                        <div className={`${Styles.execution} ${Styles.listBorder}`}>
                            <h3>EXECUTION</h3>
                            <ul>
                                <li>28. Cultural Fit and HR Due Diligence</li>
                                <li>29. IT Systems and Data Infrastructure Review</li>
                                <li>30. ESG Considerations and Sustainability Posture</li>
                                <li>31. Legal and Regulatory Due Diligence</li>
                                <li>32. Tax Exposure and Optimization Opportunities</li>
                                <li>33. Environmental and Regulatory Liabilities</li>
                                <li>34. Deal Structure and Transaction Mechanics</li>
                                <li>35. Summary of Red Flags and Required Follow-Ups</li>
                                <li>36. Customer Concentration and Retention Risk</li>
                                <li>37. Supply Chain and Vendor Dependencies</li>
                                <li>38. IT Infrastructure and Data Security</li>
                                <li>39. ESG Assessment (Environmental, Social, Governance)</li>
                                <li>40. Integration Risk and Synergy Potential</li>
                                <li>41. Scenario Modeling and Sensitivity Analysis</li>
                                <li>42. Cultural Fit and Human Capital Compatibility</li>
                                <li>43. IT Systems and Cybersecurity Risk Audit</li>
                                <li>44. Environmental, Social, and Governance (ESG) Deep Dive</li>
                                <li>45. Summary Dashboard and Deal Readiness Scorecard</li>
                                <li>46. Post-Close Integration Readiness</li>
                                <li>47. Stakeholder Alignment and Communication Planning</li>
                                <li>48. Final Recommendations for Post-Due Diligence Action</li>
                            </ul>
                        </div>

                        <div className={`${Styles.insight} ${Styles.listBorder} c-gray`}>
                            <h3 className="bg-white"></h3>
                            <ul className="c-gray">
                                <li>49. Q&A</li>
                                <li>50. Thank You</li>
                                <li>51. Appendix</li>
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

export default TableOfContentsDD;
