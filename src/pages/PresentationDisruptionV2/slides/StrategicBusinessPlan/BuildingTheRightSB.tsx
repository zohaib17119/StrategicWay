import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Building = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/building.png"

const BuildingTheRightSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.BuildingTheRightSB}  ${Styles.CompanyProfileSB}`}>
                <div className={Styles.BuildImage}>
                    <img fetchPriority="high" decoding="async"src={Building} alt="Building" />
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Structure_Type} icon={<span>{Variables?.Structure_Type}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Key_Role} icon={<span>{Variables?.Key_Role}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Team_Focus} icon={<span>{Variables?.Team_Focus}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Leadership_Priority} icon={<span>{Variables?.Leadership_Priority}</span>} /></li>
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
export default BuildingTheRightSB;