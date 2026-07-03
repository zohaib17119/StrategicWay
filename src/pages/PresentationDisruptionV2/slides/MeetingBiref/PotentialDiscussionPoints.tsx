import Styles from "./styles.module.scss"

const PotentialDiscussionPoints = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                <div>
                    <ul>
                        <li>{Variables?.Innovation_and_RnD}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Operational_Efficiency}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Sustainability_Goals}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default PotentialDiscussionPoints;