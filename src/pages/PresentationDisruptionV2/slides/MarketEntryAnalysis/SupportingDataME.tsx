import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const SupportingDataME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}  `}>
                <h4>Supplement 1: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Supplement_1} icon={<span>{Variables?.Supplement_1}</span>} /></li>
                </ul>
                <h4>Supplement 2: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Supplement_2} icon={<span>{Variables?.Supplement_2}</span>} /></li>
                </ul>
                <h4>Supplement 3: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Supplement_3} icon={<span>{Variables?.Supplement_3}</span>} /></li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default SupportingDataME;