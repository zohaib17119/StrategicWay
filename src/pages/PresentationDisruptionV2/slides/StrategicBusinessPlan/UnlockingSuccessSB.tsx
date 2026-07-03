import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const UnlockingSuccessSB = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.UnlockingSuccessSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--secondary)'}}>
                                <h3>1</h3>
                            </div>
                            <h3>Enabler 1: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Enabler_1} icon={<span>{Variables?.Enabler_1}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'#1e70a0'}}>
                                <h3>2</h3>
                            </div>
                            <h3>Enabler 2: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Enabler_2} icon={<span>{Variables?.Enabler_2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--primary)'}}>
                                <h3>3</h3>
                            </div>
                            <h3>Enabler 3: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Enabler_3} icon={<span>{Variables?.Enabler_3}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <div className={Styles.count} style={{backgroundColor:'var(--black)'}}>
                                <h3>4</h3>
                            </div>
                            <h3>Enabler 4: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Enabler_4} icon={<span>{Variables?.Enabler_4}</span>} /></li>
                            </ul>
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
export default UnlockingSuccessSB;