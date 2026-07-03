import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const StrategicImperativesSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicImperativesSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Priority 1: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Priority_1} icon={<span>{Variables?.Priority_1}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Priority 2: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Priority_2} icon={<span>{Variables?.Priority_2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 >Priority 3: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Priority_3} icon={<span>{Variables?.Priority_3}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Supporting Actions: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Supporting_Actions} icon={<span>{Variables?.Supporting_Actions}</span>} /></li>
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
export default StrategicImperativesSB;