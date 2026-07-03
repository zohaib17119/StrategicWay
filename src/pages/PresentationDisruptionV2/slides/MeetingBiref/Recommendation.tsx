import Styles from "./styles.module.scss"
import { BsSearch } from 'react-icons/bs';
import { TbTargetArrow } from 'react-icons/tb';
import { PiHandshake } from 'react-icons/pi';

const Recommendation = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                <div className={Styles.RecommandationIcons}>
                    <h2>Meeting Strategy</h2>
                    <h3 className={Styles.half}><BsSearch className={Styles.icon} /> <span>1st Half: Discovery—uncover their specific needs and pain points.</span></h3>
                    <h3 className={Styles.secondHalf}><TbTargetArrow className={Styles.icon} /><span>2nd Half: Positioning—how we uniquely solve their challenges.</span></h3>
                    <h3 className={Styles.closing}><PiHandshake className={Styles.icon} /><span>Closing: Next steps, setting action items, and follow-up strategy.</span></h3>
                </div>
                <div className={Styles.RecommandationList}>
                    <h3>Key Talking Points</h3>
                    <ul>
                        <li>{Variables?.Topic_1}</li>
                        <li>{Variables?.Topic_2}</li>
                        <li>{Variables?.Topic_3}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default Recommendation;