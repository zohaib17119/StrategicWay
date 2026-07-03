import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Understanding Target Customer Perceptions (DetailedCustomerME)
// Adding scroll so all content is visible

const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/segmenta.png"
const cash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/segmentb.png"

const DetailedCustomerME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EngagementbySE} ${Styles.DetailedCustomerME_Scroll}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg}>
                            <img fetchPriority="high" decoding="async" src={revenue} alt="revenue" />
                            <h3>Persona 1</h3>
                            <h4><TooltipCustom content={Variables?.Persona_1} icon={<span>{Variables?.Persona_1}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg}>
                            <img fetchPriority="high" decoding="async" src={cash} alt="cash" />
                            <h3>Persona 2</h3>
                            <h4><TooltipCustom content={Variables?.Persona_2} icon={<span>{Variables?.Persona_2}</span>} /></h4>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrapper}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer}>
                            <h3 className={Styles.ChildBoxTitle}>Buying Journey:</h3>
                            <h4 className={Styles.ChildBoxTitle}><TooltipCustom content={Variables?.Pain_Point} icon={<span>{Variables?.Pain_Point}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer}>
                            <h3 className={Styles.ChildBoxTitle}>Decision Factor:</h3>
                            <h4 className={Styles.ChildBoxTitle}><TooltipCustom content={Variables?.Purchase_Trigger} icon={<span>{Variables?.Purchase_Trigger}</span>} /></h4>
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
export default DetailedCustomerME;