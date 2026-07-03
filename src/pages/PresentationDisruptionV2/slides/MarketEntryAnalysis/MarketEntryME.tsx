import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const MarketEntryME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EngagementbySE} ${Styles.VoiceofSE} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h3><TooltipCustom content={Variables?.Option_1} icon={<span>{Variables?.Option_1}</span>} /></h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Evaluation_Criteria} icon={<span>{Variables?.Evaluation_Criteria}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h3><TooltipCustom content={Variables?.Option_2} icon={<span>{Variables?.Option_2}</span>} /></h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Evaluation_Criteria} icon={<span>{Variables?.Evaluation_Criteria}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h3><TooltipCustom content={Variables?.Option_3} icon={<span>{Variables?.Option_3}</span>} /></h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Evaluation_Criteria} icon={<span>{Variables?.Evaluation_Criteria}</span>} /></li>
                            </ul>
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
export default MarketEntryME;