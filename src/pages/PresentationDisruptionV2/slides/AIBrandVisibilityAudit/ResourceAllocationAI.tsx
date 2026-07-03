import Styles from "./styles.module.scss"
const ResourceAllocationAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.ResourceAllocationAI} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3 className="m-0">1</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} style={{alignItems:'flex-start',flexDirection:'column',gap:'0'}} >
                                    <h3 className="m-0">  Required Internal Roles:  </h3>
                                    <ul>
                                        <li className="mt-0"> {Variables?.RolesRequired}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--dark-primary)'}}>
                                    <h3 className="m-0" >2</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} style={{alignItems:'flex-start',flexDirection:'column',gap:'0'}} >
                                    <h3 className="m-0"> Partner/Agency Needs:</h3>
                                    <ul>
                                        <li className="mt-0"> {Variables?.ExternalSupport}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--primary)'}}>
                                    <h3 className="m-0">3</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} style={{alignItems:'flex-start',flexDirection:'column',gap:'0'}} >
                                    <h3 className="m-0">Milestones by Phase:  </h3>
                                    <ul>
                                        <li className="mt-0"> {Variables?.TimelineBreakdown}</li>
                                    </ul>
                                </div>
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
export default ResourceAllocationAI;