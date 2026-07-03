import Styles from "./styles.module.scss"

const ActionPlanSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.KeyAreasSF} ${Styles.ActionPlanSF} `}>
                <div className={Styles.wrap}>
                    <h4 className="c-yellow">Commitment</h4>
                    <div className={`${Styles.child} ${Styles.firstdiv}`}>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>1</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.Commitment_1}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>2</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.Commitment_2} </h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>3</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.Commitment_3} </h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>4</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.Commitment_4} </h4>
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.thirdlast}`}>
                        <div className={`${Styles.third} ${Styles.square}`}>
                            <h4 className={`${Styles.globalScrollBar}`}>Week 1 Checklist: {Variables?.Week1_Checklist} </h4>
                            <h4 className={`${Styles.globalScrollBar}`}>Month 1 Goals: {Variables?.Month1_Goals} </h4>
                            <h4 className={`${Styles.globalScrollBar}`}>Success Timeline: {Variables?.Success_Timeline} </h4>
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.secondlast}`}>
                        <div className={`${Styles.second} ${Styles.square}`}>
                            <h4 className={`${Styles.globalScrollBar}`} >Personal Promise: {Variables?.Personal_Promise} </h4>
                            <h4 className={`${Styles.globalScrollBar}`} >Support Availability: {Variables?.Support_Availability} </h4>
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.last}`}>
                        <div className={`${Styles.third} ${Styles.square}`}>
                            <h4 className={`${Styles.globalScrollBar}`}>Next Step: {Variables?.Next_Step} </h4>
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

export default ActionPlanSF;