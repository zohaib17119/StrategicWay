import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const RecommendationsAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Immediate Actions (0-30 days) </h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Bucket1}</h4> 
                </div>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Medium-Term Plays (30-90 days)</h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Bucket2}</h4> 
                </div>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} />Long-Term Growth Investments (90+ days) </h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.Bucket3}</h4> 
                </div>
                <div>
                    <h4> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Aligned to Business Impact </h4> 
                    <h4 className="graphik-reg ms-4">{Variables?.AlignmentNote}</h4> 
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default RecommendationsAI;