import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const AuditObjectivesAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}`}>
                <h4>
                    <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Strategic Rationale:
                    <br /><span className="graphik-reg ms-3">{Variables?.BusinessRationale}</span>
                </h4> 
                <h4>
                    <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Scope & Framework:
                    <br /><span className="graphik-reg ms-3">{Variables?.AuditScope}</span>
                </h4> 
                <h4>
                    <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Data Sources:
                </h4>
                <div className="ms-3">
                    <h4>
                        <BiSolidRightArrow className="c-offWhite" style={{ width: '2cqw' }} /> Premium Market Platforms:
                        <br /><span className="graphik-reg ms-3">{Variables?.PlatformList}</span>
                    </h4>
                    <h4>
                        <BiSolidRightArrow className="c-offWhite" style={{ width: '2cqw' }} /> Search Volume Tools:
                        <br /><span className="graphik-reg ms-3">{Variables?.SearchToolsUsed}</span>
                    </h4>
                    <h4>
                        <BiSolidRightArrow className="c-offWhite" style={{ width: '2cqw' }} /> AI Interaction Analysis:
                        <br /><span className="graphik-reg ms-3">{Variables?.AIResponseFramework}</span>
                    </h4>
                </div> 
                <h4>
                    <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> Benchmark Logic:
                    <br /><span className="graphik-reg ms-3">{Variables?.CompetitorSelectionRationale}</span>
                </h4> 
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AuditObjectivesAI;