import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/segmenta.png"
const cash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/segmentb.png"

const BrandPerceptionME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EngagementbySE} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                            <h3>Persona 1</h3>
                            <h4><TooltipCustom content={Variables?.Persona_1} icon={<span>{Variables?.Persona_1}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={cash} alt="cash" />
                            <h3>Persona 2</h3>
                            <h4><TooltipCustom content={Variables?.Persona_2} icon={<span>{Variables?.Persona_2}</span>} /></h4>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Pain Point:</h3>
                            <h4 className={Styles.ChildBoxTitle}><TooltipCustom content={Variables?.Buying_Journey} icon={<span>{Variables?.Buying_Journey}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle}>Purchase Trigger:</h3>
                            <h4 className={Styles.ChildBoxTitle}><TooltipCustom content={Variables?.Decision_Factor} icon={<span>{Variables?.Decision_Factor}</span>} /></h4>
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
export default BrandPerceptionME;