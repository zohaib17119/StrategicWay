import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Company = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/company.png"
const mission = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/mission.png"
const vision = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/vision.png"
const CompanyProfileSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CompanyProfileSB}`}>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapFirst}`}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxImg}>
                            <img fetchPriority="high" decoding="async"src={Company} alt="Company" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Company Name</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxImg}>
                            <img fetchPriority="high" decoding="async"src={mission} alt="mission" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{color:"#1e70a0"}}>Mission</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Mission} icon={<span>{Variables?.Mission}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxImg}>
                            <img fetchPriority="high" decoding="async"src={vision} alt="vision" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-primary">Vision</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Vision} icon={<span>{Variables?.Vision}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 >Legal Structure</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Legal_Structure} icon={<span>{Variables?.Legal_Structure}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Strategic Focus</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Strategic_Focus} icon={<span>{Variables?.Strategic_Focus}</span>} /></li>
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
export default CompanyProfileSB;