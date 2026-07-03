import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const MarketingStrategy = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Paid Media</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>Digital advertising (SEM, social, display)</li>
                                <li>Sponsorships and partnerships</li>
                                <li>Retargeting and account-based campaigns</li>
                                <li>Lead generation campaigns</li>
                                <li><TooltipCustom content={Variables?.Paid_Campaign_Types} icon={<span>Campaign Types: {Variables?.Paid_Campaign_Types}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Lead_Gen_Sources} icon={<span>Lead Generation Sources: {Variables?.Lead_Gen_Sources}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Earned Media</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>PR and media relations strategy</li>
                                <li>Thought leadership program</li>
                                <li>Influencer engagement approach</li>
                                <li>Industry analyst relations</li>
                                <li><TooltipCustom content={Variables?.Media_Outlets} icon={<span>Target Media Outlets: {Variables?.Media_Outlets}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Influencer_Targets} icon={<span>Influencer/Thought Leader Targets: {Variables?.Influencer_Targets}</span>} /></li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Shared Media</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>Social media strategy by platform</li>
                                <li>Community building and engagement</li>
                                <li>Co-marketing with partners</li>
                                <li>Advocacy and loyalty programs</li>
                                <li><TooltipCustom content={Variables?.Top_Performing_Platforms} icon={<span>Top Performing Platforms: {Variables?.Top_Performing_Platforms}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Engagement_Tactics} icon={<span>Engagement Tactics: {Variables?.Engagement_Tactics}</span>} /></li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Owned Media</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>SEO Strategy and Content Hub</li>
                                <li>Website/product experience optimization</li>
                                <li>Email and direct channel programs</li>
                                <li>Customer marketing initiatives</li>
                                <li><TooltipCustom content={Variables?.SEO_Keywords} icon={<span>SEO Keywords: {Variables?.SEO_Keywords}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Content_Themes} icon={<span>Content Themes: {Variables?.Content_Themes}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Email_Cadence} icon={<span>Email Cadence Strategy: {Variables?.Email_Cadence}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#808080' }}>
                            <h3 className={Styles.ChildBoxTitle}>Cross-Channel Integration Points</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li><TooltipCustom content={Variables?.Journey_Map_Touchpoints} icon={<span>Customer journey touchpoint mapping: {Variables?.Journey_Map_Touchpoints}</span>} /></li>
                                <li>Content repurposing strategy</li>
                                <li><TooltipCustom content={Variables?.Attribution_Model_Type} icon={<span>Attribution model type: {Variables?.Attribution_Model_Type}</span>} /></li>
                            </ul>
                            <ul>
                                <li><TooltipCustom content={Variables?.Messaging_By_Segment} icon={<span>Messaging Frameworks by Segment: {Variables?.Messaging_By_Segment}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Campaign_Plan} icon={<span>Campaign Structure and Sequencing: {Variables?.Campaign_Plan}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Expected_Marketing_ROI} icon={<span>Resource Allocation and ROI Expectations: {Variables?.Expected_Marketing_ROI}</span>} /></li>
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
export default MarketingStrategy;