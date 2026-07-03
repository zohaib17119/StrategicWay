import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
import { BiSolidRightArrow } from "react-icons/bi";

const ConclusionAndStrategicSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Action 1 </h4> 
                <ul>
                    <li><TooltipCustom content={Variables?.Strategic_Action_1} icon={<span>{Variables?.Strategic_Action_1}</span>} /></li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Action 2 </h4> 
                <ul>
                    <li><TooltipCustom content={Variables?.Strategic_Action_2} icon={<span>{Variables?.Strategic_Action_2}</span>} /></li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} />Strategic Action 3 </h4> 
                <ul>
                    <li><TooltipCustom content={Variables?.Strategic_Action_3} icon={<span>{Variables?.Strategic_Action_3}</span>} /></li>
                </ul>
                <h4><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Call to Action </h4> 
                <ul>
                    <li><TooltipCustom content={Variables?.Call_to_Action} icon={<span>{Variables?.Call_to_Action}</span>} /></li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ConclusionAndStrategicSB;