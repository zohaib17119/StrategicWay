import Styles from "./styles.module.scss"

const KeyDecisionMakers = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                <div>
                    <ul>
                        <li>{Variables?.Key_Decision_Maker_1}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Key_Decision_Maker_2}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Key_Decision_Maker_3}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Key_Decision_Maker_4}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default KeyDecisionMakers;