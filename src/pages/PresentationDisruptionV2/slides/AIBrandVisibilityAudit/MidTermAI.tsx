import { BiSolidRightArrow } from "react-icons/bi";
import Styles from "./styles.module.scss"
const MidTermAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.KeyDecisions}`} style={{aspectRatio: '15/6'}}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.boxParent}>
                        <h3>Thought Leadership Content Series</h3>
                        <div className={Styles.ChildBox} style={{ height: '100%', backgroundColor: '#f2f2f2' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.ContentThemes}</li>
                                </ul>
                            </div>

                        </div>
                    </div>
                    <div className="d-flex justify-content-center align-items-center">
                        <h2> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> </h2>
                    </div>
                    <div className={Styles.boxParent}>
                        <h3>AI-First Landing Pages</h3>
                        <div className={Styles.ChildBox} style={{ border: '0.01cqw dashed var(--black)',height :"100%",  backgroundColor: 'white'  }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.NewPages}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-center align-items-center">
                        <h2> <BiSolidRightArrow className="c-primary" style={{ width: '2cqw' }} /> </h2>
                    </div>
                    <div className={Styles.boxParent}>
                        <h3>Strategic Distribution Channels</h3>
                        <div className={Styles.ChildBox} style={{ border: '0.01cqw dashed var(--black)',height :"100%",  backgroundColor: 'white'  }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.Partnerships}</li>
                                </ul>
                            </div>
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
export default MidTermAI;