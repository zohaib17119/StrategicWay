import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const PurposeAndVisionSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PurposeAndVisionSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Purpose</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="text-center graphik-reg">Purpose Statement:</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Purpose_Statement} icon={<span>{Variables?.Purpose_Statement}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Vision</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="text-center graphik-reg">Vision Statement: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Vision_Statement} icon={<span>{Variables?.Vision_Statement}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Cultural Anchor: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Cultural_Anchor} icon={<span>{Variables?.Cultural_Anchor}</span>} /></li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Long-Term Aspiration:</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Long_Term_Aspiration} icon={<span>{Variables?.Long_Term_Aspiration}</span>} /></li>
                            </ul>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default PurposeAndVisionSB;