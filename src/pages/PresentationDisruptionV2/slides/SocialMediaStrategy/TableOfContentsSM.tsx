import Styles from "./styles.module.scss"

const TableOfContentsSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsSM}`}>
                <div className={Styles.tableList}>
                    <div>
                        <div className={`${Styles.insight} ${Styles.listBorder}`}>
                            <h3>INSIGHTS</h3>
                            <ul>
                                <li>3. Executive Summary</li>
                                <li>4. Objectives</li>
                                <li>5. Market Signals & Ecosystem Trends</li>
                                <li>6. Growth Opportunities</li>
                                <li>7. Audience Profiles & Engagement Patterns</li>
                                <li>8. Competitive Gap Map</li>
                                <li>9. Opportunity Summary</li>
                            </ul>
                        </div>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <h3>STRATEGY</h3>
                            <ul>
                                <li>10. Brand Voice Guidelines</li>
                                <li>11. Content Pillars & Themes</li>
                                <li>12. Visual & Caption Strategy — LinkedIn</li>
                                <li>13. Visual & Caption Strategy — Instagram</li>
                                <li>14. Visual & Caption Strategy — TikTok</li>
                                <li>15. Visual & Caption Strategy — YouTube</li>
                                <li>16. Visual & Caption Strategy — X (formerly Twitter)</li>
                                <li>17. Visual & Caption Strategy — Facebook</li>
                                <li>18. Visual & Caption Strategy — Google My Business</li>
                                <li>19. Visual & Caption Strategy — Snapchat</li>
                                <li>20. Messaging Matrix</li>
                                <li>21. Voice Consistency Snapshot</li>
                                <li>22. Content Cadence & Format Strategy</li>
                                <li>23. Visual Identity Guidelines</li>
                                <li>24. Visual Brief Reference Board</li>
                                <li>25. Hashtag, Caption & CTA Guide</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.execution} ${Styles.listBorder}`}>
                        <h3>EXECUTION</h3>
                        <ul>
                            <li>26. 90-Day Activation Timeline</li>
                            <li>27. Roles, Tools & Workflows</li>
                            <li>28. Campaign Sample Post Library</li>
                            <li>29. Content Calendar Snapshot</li>
                            <li>30. Campaign KPI Alignment</li>
                            <li>31. Content Optimization Loops</li>
                            <li>32. Risk & Crisis Content Protocols</li>
                            <li>33. Seasonal Planning Framework</li>
                            <li>34. Final Activation Checklist</li>
                            <li>35. Measurement Dashboard Overview</li>
                            <li>36. Optimization Decision Tree</li>
                            <li>37. Post-Mortem & Retrospective Cadence</li>
                            <li>38. Roadmap for Scaling Content Strategy</li>
                            <li>39. Creative Testing Framework</li>
                            <li>40. Creator & Influencer Collaboration Model</li>
                            <li>41. Content Governance Protocol</li>
                            <li>42. Training & Enablement Plan</li>
                            <li>43. Recommendations</li>
                            <li>44. Q&A</li>
                            <li>45. Thank You Page</li>
                            <li>46. Appendix – Full Content Deliverables by Section</li>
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

export default TableOfContentsSM;
