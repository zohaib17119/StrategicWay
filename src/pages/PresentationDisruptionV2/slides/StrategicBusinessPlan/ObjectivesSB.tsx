import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const ObjectivesSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <h4 title={Variables?.Objective_1}><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 1: 
                    <span className="graphik-reg">{Variables?.Objective_1}</span>
                </h4> 
                <h4 title={Variables?.Objective_2}><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 2: 
                    <span className="graphik-reg">{Variables?.Objective_2}</span>
                </h4> 
                <h4 title={Variables?.Objective_3}><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 3: 
                    <span className="graphik-reg">{Variables?.Objective_3}</span>
                </h4> 
                <h4 title={Variables?.Objective_4}><BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Objective 4: 
                    <span className="graphik-reg">{Variables?.Objective_4}</span>
                </h4> 
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ObjectivesSB;