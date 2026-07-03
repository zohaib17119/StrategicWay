import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const RecommendationAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Action 1 </h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Automation_Priority}</h4> 
                </div>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Action 2</h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Marketing_Initiative}</h4> 
                </div>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} />Strategic Action 3</h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Performance_Alignment_Action}</h4> 
                </div>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Action 4 </h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Executive_Commitment_Prompt}</h4> 
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default RecommendationAI;