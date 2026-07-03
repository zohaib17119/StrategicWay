import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const KeyDecisions = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.KeyDecisions}`} style={{aspectRatio: '15/6'}}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.boxParent}>
                        <h3>Decision 1:</h3>
                        <div className={Styles.ChildBox} style={{ border: '0.01cqw dashed var(--black)', height: '100%'  }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li><TooltipCustom content={Variables?.Decision_1} icon={<span>{Variables?.Decision_1}</span>} /></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.boxParent}>
                        <h3>Decision 2:</h3>
                        <div className={Styles.ChildBox} style={{ height: '100%', backgroundColor: '#f2f2f2' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li><TooltipCustom content={Variables?.Decision_2} icon={<span>{Variables?.Decision_2}</span>} /></li>
                                </ul>
                            </div>

                        </div>
                    </div>
                    <div className={Styles.boxParent}>
                        <h3>Dependencies:</h3>
                        <div className={Styles.ChildBox} style={{ backgroundColor: 'var(--secondary)', height: '100%' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul style={{color:"var(--white)"}}>
                                    <li><TooltipCustom content={Variables?.Decision_Dependencies} icon={<span>{Variables?.Decision_Dependencies}</span>} /></li>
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
export default KeyDecisions;