import Styles from "./styles.module.scss"
const BusinessPriorityAndChallenges = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainerInBoxes}>
                <div className={Styles.ChildBox}>
                    <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                        <h3 className={Styles.ChildBoxTitle}>Primary Challenges & Business Goals</h3>

                    </div>
                    <div className={Styles.ChildBoxBulletContainer} >
                        <ul style={{color: 'var(--secondary)', fontFamily: 'Grpahik Bold'}}>
                            <li>{Variables?.Challenge_1}</li>
                            <li>{Variables?.Challenge_2}</li>
                            <li>{Variables?.Challenge_3}</li>
                        </ul>
                    </div>

                </div>
                <div className={Styles.ChildBox}>
                    <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                        <h3 className={Styles.ChildBoxTitle}>Our Alignment</h3>
                    </div>
                    <div className={Styles.ChildBoxBulletContainer} >
                        <ul>
                            <h3>{Variables?.Solution_1}</h3>
                            <li>Addresses: {Variables?.Challenge_1}</li>
                            <h3>{Variables?.Solution_2}</h3>
                            <li>{Variables?.Solution_2_Desc}</li>
                            <h3>{Variables?.Solution_3}</h3>
                            <li>{Variables?.Solution_3_Desc}</li>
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
export default BusinessPriorityAndChallenges;