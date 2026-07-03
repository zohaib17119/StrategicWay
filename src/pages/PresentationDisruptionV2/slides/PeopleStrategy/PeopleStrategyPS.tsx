import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
import { BiSolidRightArrow } from "react-icons/bi";

const PeopleStrategyPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.withOutBulletContainer}`}>
                <h4><TooltipCustom content={Variables?.Objective1} icon={<span><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 1: {Variables?.Objective1}</span>} /></h4>
                <h4><TooltipCustom content={Variables?.Objective2} icon={<span><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 2: {Variables?.Objective2}</span>} /></h4>
                <h4><TooltipCustom content={Variables?.Objective3} icon={<span><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 3: {Variables?.Objective3}</span>} /></h4>
                <h4><TooltipCustom content={Variables?.Objective4} icon={<span><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 4: {Variables?.Objective4}</span>} /></h4>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default PeopleStrategyPS;