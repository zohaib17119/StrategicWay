import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const LeadershipandCommunicationPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}`}>
                <h2>Manager trust score: {Variables?.ManagerTrustScore}</h2>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'19/6'}}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{height:"10cqh",backgroundColor: 'var(--secondary)' }}>
                            <h3 style={{width:'60%'}} className={`${Styles.ChildBoxTitle} text-center`}>Leadership communication clarity</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.ClarityScore} icon={<span>{Variables?.ClarityScore}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{height:"10cqh", backgroundColor: 'var(--primary)' }}>
                            <h3 style={{width:'60%'}} className={`${Styles.ChildBoxTitle} text-center`}>Top gaps in leadership effectiveness</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.LeadershipGap1} icon={<span>{Variables?.LeadershipGap1}</span>} /></li>
                               <li><TooltipCustom content={Variables?.LeadershipGap2} icon={<span>{Variables?.LeadershipGap2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{height:"10cqh", backgroundColor: 'var(--dark-primary)' }}>
                            <h3 style={{width:'60%'}} className={`${Styles.ChildBoxTitle} text-center`}>Notable quote</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.QuoteOnLeadership} icon={<span>{Variables?.QuoteOnLeadership}</span>} /></li>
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
export default LeadershipandCommunicationPS;
