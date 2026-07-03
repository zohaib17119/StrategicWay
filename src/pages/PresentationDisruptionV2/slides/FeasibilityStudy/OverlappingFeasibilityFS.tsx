import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const overlapImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/overlap.png"

const OverlappingFeasibilityFS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.OverlappingFeasibility}`}>     
                <div>
                    <img fetchPriority="high" decoding="async"src={overlapImage} alt="overlapImage" />
                </div>
               
                <div>
                   <h4>
                        Venn Diagram:{" "}
                        <TooltipCustom
                            content={Variables?.Feasibility_Overlap_Visual}
                            icon={<span>{Variables?.Feasibility_Overlap_Visual}</span>}
                        />
                    </h4>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}

export default OverlappingFeasibilityFS;