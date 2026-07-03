import Styles from "./styles.module.scss";

const TableOfAI = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>

      <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.TableOfAI} ${Styles.globalScrollBar}`} >
        <div className={Styles.list}>
          <div>
            <div>
              <ul>
                <li>Slide 1: <b>Cover Slide</b></li>
                <li>Slide 3: <b>Executive Summary</b></li>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 4: <b>Audit Objectives & Methodology</b></li>
                <ul>
                  <li>Slide 5: Strategic Rationale</li>
                  <li>Slide 6: Audit Scope & Framework</li>
                  <li>Slide 7: Data Sources & Analysis Methods</li>
                  <li>Slide 8: Competitive Benchmarking Logic</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 9: <b>AI Ecosystem Landscape Analysis</b></li>
                <ul>
                  <li>Slide 10: Answer Engine Market Dynamics</li>
                  <li>Slide 11: Industry-Specific AI Usage Patterns</li>
                  <li>Slide 12: Consumer Query Behavior Trends</li>
                  <li>Slide 13: Emerging Answer Engine Optimization (AEO) Standards</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 14: <b>Brand Visibility Assessment</b></li>
                <ul>
                  <li>Slide 15: AI Brand Presence Score</li>
                  <li>Slide 16: Search Volume & Brand Query Analysis</li>
                  <li>Slide 17: Brand Mention Frequency & Context Mapping</li>
                  <li>Slide 18: Keyword Position Analysis vs. AI Recommendations</li>
                  <li>Slide 19: Sentiment & Positioning Analysis</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 20: <b>Competitive Intelligence Overview</b></li>
                <ul>
                  <li>Slide 21: Competitor AI Visibility Rankings</li>
                  <li>Slide 22: Competitive Traffic & Keyword Analysis</li>
                  <li>Slide 23: Share of Search vs. Share of AI Voice</li>
                  <li>Slide 24: Content Gap Analysis & Opportunities</li>
                  <li>Slide 25: Market Leadership Opportunities</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 26: <b>Customer Intent & Query Analysis Overview</b></li>
                <ul>
                  <li>Slide 27: Most Frequent Industry Queries & Search Volume</li>
                  <li>Slide 28: Search Trends & Seasonality Analysis</li>
                  <li>Slide 29: Purchase Intent Signal Analysis</li>
                  <li>Slide 30: Query Intent Motivators vs. AI Response Correlation</li>
                  <li>Slide 31: Unmet Customer Needs Assessment</li>
                </ul>
              </ul>
            </div>
          </div>
          <div>
            <div>
              <ul>
                <li>Slide 32: <b>Strategic Implications Overview</b></li>
                <ul>
                  <li>Slide 33: Revenue Impact Analysis</li>
                  <li>Slide 34: Market Share Risk Assessment</li>
                  <li>Slide 35: Competitive Threat Evaluation</li>
                  <li>Slide 36: Growth Opportunity Identification</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 37: <b>Strategic Recommendations Overview</b></li>
                <ul>
                  <li>Slide 38: Immediate Actions (0–30 Days)</li>
                  <li>Slide 39: Medium-Term Initiatives (30–90 Days)</li>
                  <li>Slide 40: Long-Term Strategic Investments (90+ Days)</li>
                  <li>Slide 41: Resources & Timeline</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 42: <b>Implementation Roadmap Overview</b></li>
                <ul>
                  <li>Slide 43: Quick Wins & Early Impact Initiatives</li>
                  <li>Slide 44: Capability Building Requirements</li>
                  <li>Slide 45: Technology & Platform Recommendations</li>
                  <li>Slide 46: Success Metrics & KPI Framework</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 47: <b>ROI Projections & Business Case</b></li>
                <ul>
                  <li>Slide 48: Investment Requirements</li>
                  <li>Slide 49: Revenue Impact Modeling</li>
                  <li>Slide 50: Cost-Benefit Analysis</li>
                  <li>Slide 51: Payback Period Assessment</li>
                </ul>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 52: <b>Q&A</b></li>
                <li>Slide 53: <b>Thank You</b></li>
              </ul>
            </div>
            <div>
              <ul>
                <li>Slide 54: <b>Appendix Overview</b></li>
                <ul>
                  <li>Slide 55: Appendix A – Keyword & Query Analysis Data</li>
                  <li>Slide 56: Appendix B – Competitive Benchmark Methodology</li>
                  <li>Slide 57: Appendix C – AI Platform Analysis Framework</li>
                  <li>Slide 58: Appendix D – Market Intelligence & Trends Data</li>
                  <li>Slide 59: Appendix E – Industry Best Practices Reference</li>
                </ul>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className={Styles.BottomContainer}>
        <h4>{Variables?.Client_Name}</h4>
      </div>
    </div>
  );
};

export default TableOfAI;
