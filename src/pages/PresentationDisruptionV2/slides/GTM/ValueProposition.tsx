import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const valueProposition = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/valueProposition.png"

const ValueProposition = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.valueProposition}`}>  
                <div className={Styles.valueImgWrap}>
                    <div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.Value_Differentiation} icon={<span>Differentiation by segment: ValueDifferentiation{Variables?.Value_Differentiation}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.Positioning_Map} icon={<span>Competitive positioning map: ValueDifferentiation{Variables?.Positioning_Map}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.Evidence_Of_Fit} icon={<span>Proof of market fit: ValueDifferentiation{Variables?.Evidence_Of_Fit}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <img fetchPriority="high" decoding="async"src={valueProposition} alt="value Proposition" />
                    </div>
                </div>   
               
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ValueProposition;