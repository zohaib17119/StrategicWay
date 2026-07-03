import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
import { domainConfig } from "src/hooks/useDomainConfig";

const TableOfContentsME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsSM} ${Styles.TableOfContentsSE}`}>
                <div className={Styles.tableList}>
                    <div>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li>Executive Summary</li>
                                <li>Strategic Market Entry Goals</li>
                                <li>Market Opportunity Assessment</li>
                                <li>Segmentation Framework</li>
                                <li>Target Market Characteristics</li>
                                <li>Customer Challenges and Triggers</li>
                                <li>Competitive Landscape Overview</li>
                                <li>Strength and Differentiation Grid</li>
                                <li>Market Entry Strategy Options</li>
                                <li>Chosen Market Entry Path</li>
                                <li>Go-To-Market Strategy Overview</li>
                                <li>Brand and Messaging Strategy</li>
                                <li>Detailed Customer Personas</li>
                                <li>Sales Enablement and Conversion Plan</li>
                                <li>Success Metrics and KPIs</li>
                                <li>Market Entry Risks and Mitigation Plan</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.execution} ${Styles.listBorder} ${Styles.listNoCount}`}>
                        <ul>
                            <li>17. Market Entry Implementation Timeline</li>
                            <li>18. Exit and Pivot Considerations</li>
                            <li>19. Market Risk Readiness</li>
                            <li>20. Cultural Considerations and Localization Tactics</li>
                            <li>21. Enabling Partners through {domainConfig.brandName}</li>
                            <li>22. Operational Enablement Plan</li>
                            <li>23. Customer Personas and Buyer Journeys</li>
                            <li>24. Positioning the Brand to Win</li>
                            <li>25. Long-Term Outlook and Exit Planning</li>
                            <li>26. Compliance Alignment Using {domainConfig.brandName} Tools</li>
                            <li>27. Leveraging Alliances Through Market Strength</li>
                            <li>28. Bringing the Strategy to Life- Locally</li>
                            <li>29. Are We Ready To Launch?</li>
                            <li>30. Strategic Recommendations Summary</li>
                            <li>31. Questions and Alignment Discussion</li>
                            <li>32. Thank you</li>
                            <li>33. Supporting Data and Appendix</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default TableOfContentsME;
