import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const program = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/marketa.png'
const MarketRiskME = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ProgramParticipationSE}`}>
                <div className={Styles.mainChild}>
                    <div className={Styles.mainChildLeft}>
                        <img fetchPriority="high" decoding="async"src={program} alt="program" />
                    </div>
                    <div className={Styles.mainChildRight}>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Regulatory Risk</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li><TooltipCustom content={Variables?.Regulatory_Risk} icon={<span>{Variables?.Regulatory_Risk}</span>} /></li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Value Brand</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li><TooltipCustom content={Variables?.Monitoring_Strategy} icon={<span>{Variables?.Monitoring_Strategy}</span>} /></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrap}>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Internal Action</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li><TooltipCustom content={Variables?.Internal_Action} icon={<span>{Variables?.Internal_Action}</span>} /></li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxTitleBox} >
                                    <h3 className={Styles.ChildBoxTitle}>Operational Impact</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul >
                                        <li><TooltipCustom content={Variables?.Operational_Impact} icon={<span>{Variables?.Operational_Impact}</span>} /></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default MarketRiskME;