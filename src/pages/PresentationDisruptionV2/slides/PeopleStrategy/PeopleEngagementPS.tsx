import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const PeopleEngagementPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.StrategicRecommendations} ${Styles.MarketingStrategy} ${Styles.PeopleEngagement} `}>
                <h4 className="mb-1">Culture milestones</h4>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxtext} >
                            <h3>{Variables?.CulturePhase1} </h3>
                        </div>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'var(--white)'}}>
                            <h2 style={{color:'var(--primary)'}}>1</h2>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'#1e70a0'}}>
                        <div className={Styles.ChildBoxtext} >
                            <h3>{Variables?.CulturePhase2} </h3>
                        </div>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'var(--white)',borderColor:"#1e70a0"}}>
                            <h2 style={{color:'var(--secondary)'}}>2</h2>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--secondary)'}}>
                        <div className={Styles.ChildBoxtext} >
                            <h3>{Variables?.CulturePhase3} </h3>
                        </div>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'var(--white)',borderColor:"var(--secondary)"}}>
                            <h2 style={{color:'var(--black)'}}>3</h2>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapborder}`}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Leadership actions</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.LeaderAction1} icon={<span>{Variables?.LeaderAction1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.LeaderAction2} icon={<span>{Variables?.LeaderAction2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Key behavior shifts</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.BehaviorShift1} icon={<span>{Variables?.BehaviorShift1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.BehaviorShift2} icon={<span>{Variables?.BehaviorShift2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapborder}`}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>EVP activation campaigns</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Campaign1} icon={<span>{Variables?.Campaign1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Campaign2} icon={<span>{Variables?.Campaign2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Policy alignment points</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.PolicyAlignmentArea1} icon={<span>{Variables?.PolicyAlignmentArea1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.PolicyAlignmentArea2} icon={<span>{Variables?.PolicyAlignmentArea2}</span>} /></li>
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
export default PeopleEngagementPS;