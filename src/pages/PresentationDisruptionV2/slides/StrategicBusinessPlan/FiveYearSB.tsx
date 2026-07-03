import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const FiveYearSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.AutomatingWhat} ${Styles.ConclusionAndStrategic} ${Styles.FiveYearSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Efficiency Driver</h3>
                            <h4>
                                <TooltipCustom content={Variables?.Efficiency_Driver} icon={<span>{Variables?.Efficiency_Driver}</span>} />
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Revenue Target</h3>
                            <h4>
                                <TooltipCustom content={Variables?.Revenue_Target} icon={<span>{Variables?.Revenue_Target}</span>} />
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Strategy Focus</h3>
                            <h4>
                                <TooltipCustom content={Variables?.Strategy_Focus} icon={<span>{Variables?.Strategy_Focus}</span>} />
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Investment Focus</h3>
                            <h4>
                                <TooltipCustom content={Variables?.Investment_Focus} icon={<span>{Variables?.Investment_Focus}</span>} />
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}>Long-Term Benefit</h3>
                            <h4>
                                <TooltipCustom content={Variables?.Long_Term_Benefit} icon={<span>{Variables?.Long_Term_Benefit}</span>} />
                            </h4>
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
export default FiveYearSB;