import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Exit & Pivot Strategy
// Layout: Small white panel on left (placeholder/icon area), 4 sections on the RIGHT
// with: Trend Period, Exit Option 1, Exit Option 2, Signal Monitor (was hidden)

const ExitAndPivotME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.ExitAndPivotME_Layout}`}>
                {/* Left: decorative panel */}
                {/* <div className={Styles.ExitLeft}>
                    <div className={Styles.ExitLeftInner} />
                </div> */}
                {/* Right: 4 content sections */}
                {/* <div className={Styles.ExitRight}> */}
                    <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy} ${Styles.ExitScrollArea}`}>
                        <div className={Styles.ExitSection}>
                            <h4>Trend Period:</h4>
                            <ul>
                                <li><TooltipCustom content={Variables?.Exit_Trigger} icon={<span>{Variables?.Exit_Trigger}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.ExitSection}>
                            <h4>Exit Option 1:</h4>
                            <ul>
                                <li><TooltipCustom content={Variables?.Exit_Option_1} icon={<span>{Variables?.Exit_Option_1}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.ExitSection}>
                            <h4>Exit Option 2:</h4>
                            <ul>
                                <li><TooltipCustom content={Variables?.Exit_Option_2} icon={<span>{Variables?.Exit_Option_2}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.ExitSection}>
                            <h4>Signal Monitor:</h4>
                            <ul>
                                <li><TooltipCustom content={Variables?.Signal_Monitor} icon={<span>{Variables?.Signal_Monitor}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                {/* </div> */}
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default ExitAndPivotME;