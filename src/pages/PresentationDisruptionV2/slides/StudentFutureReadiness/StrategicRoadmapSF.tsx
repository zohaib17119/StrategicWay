import Styles from "./styles.module.scss"

const StrategicRoadmapSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsSM} ${Styles.TableOfContentsSE}`}>
                <div className={Styles.tableList}>
                    <div className={Styles.listNoCount}>
                        <h4 className={Styles.headingMain}>Section I: <span>STRATEGIC OVERVIEW </span></h4>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li><span className="c-gray">Slide 1:</span> Title Cover - Student Future Readiness Assessment</li>
                                <li><span className="c-gray">Slide 3:</span> Executive Summary – Your Career Success Plan</li>
                                <li><span className="c-gray">Slide 4:</span> Engagement Objectives (What We’ll Accomplish Together)</li>
                            </ul>
                        </div>
                        <h4 className={Styles.headingMain}>Section II: <span>STRATEGIC ANALYSIS </span></h4>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li><span className="c-gray">Slide 5:</span> Current Situation Analysis – Where You Are Now</li>
                                <li><span className="c-gray">Slide 6:</span> Strategic Challenges – The Challenges We’ll Tackle</li>
                                <li><span className="c-gray">Slide 7:</span> Assessment Analysis Framework – How We Analyzed Your Assessment</li>
                            </ul>
                        </div>
                        <h4 className={Styles.headingMain}>Section III: <span>STRATEGIC RECOMMENDATIONS </span></h4>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li><span className="c-gray">Slide 8:</span> Strategic Recommendations – Your Career Recommendations</li>
                                <li><span className="c-gray">Slide 9:</span> Alternative Scenarios – Backup Plans & What-Ifs</li>
                                <li><span className="c-gray">Slide 10:</span> Implementation Roadmap – Your 4-Year Action Plan</li>
                            </ul>
                        </div>
                        <h4 className={Styles.headingMain}>Section IV: <span>CAPABILITY DEVELOPMENT </span></h4>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li><span className="c-gray">Slide 11:</span> Skill Development Strategy – Building Your Skills</li>
                                <li><span className="c-gray">Slide 12:</span> Network Development Strategy – Building Your Network</li>
                                <li><span className="c-gray">Slide 13:</span> Financial Planning – The Money Side</li>
                            </ul>
                        </div>
                        <h4 className={Styles.headingMain}>Section V: <span>CAPABILITY DEVELOPMENT </span></h4>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li><span className="c-gray">Slide 14:</span> Risk Management – Managing Potential Challenges</li>
                                <li><span className="c-gray">Slide 15:</span> Success Metrics – How We’ll Track Your Success</li>
                            </ul>
                        </div>
                    </div>

                    <div className={`${Styles.execution} ${Styles.listBorder} ${Styles.listNoCount}`}>
                        <div>
                            <h4 className={Styles.headingMain}>Section VI: <span>IMPLEMENTATION & SUPPORT </span></h4>
                            <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                                <ul>
                                    <li><span className="c-gray">Slide 16:</span> Resource Requirements – Resources You’ll Need</li>
                                    <li><span className="c-gray">Slide 17:</span> Implementation Timeline – Getting Started Right Now</li>
                                    <li><span className="c-gray">Slide 18:</span> Your Ongoing Support System – How We’ll Keep You On Track</li>
                                    <li><span className="c-gray">Slide 19:</span> Let’s Get Started – Your Journey Begins Now</li>
                                </ul>
                            </div>
                            <h4 className={Styles.headingMain}>Section VII: <span>IMPLEMENTATION & SUPPORT </span></h4>
                            <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                                <ul>
                                    <li><span className="c-gray">Slide 20:</span> Q&A Session – Questions & Discussion</li>
                                    <li><span className="c-gray">Slide 21:</span> Thank You – Welcome to Your Career Journey</li>
                                    <li><span className="c-gray">Slide 22:</span> Appendix – Reference Materials</li>
                                </ul>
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

export default StrategicRoadmapSF;