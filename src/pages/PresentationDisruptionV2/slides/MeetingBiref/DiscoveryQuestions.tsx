import Styles from "./styles.module.scss"

const DiscoveryQuestions = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                
                <div>
                    <h3>Discovery Q1</h3>
                    <ul>
                        <li>{Variables?.Discovery_Q1}</li>
                    </ul>
                </div>
                <div>
                    <h3>Discovery Q2</h3>
                    <ul>
                        <li>{Variables?.Discovery_Q2}</li>
                    </ul>
                </div>
                <div>
                    <h3>Discovery Q3</h3>
                    <ul>
                        <li>{Variables?.Discovery_Q3}</li>
                    </ul>
                </div>
                <div>
                    <h3>Discovery Q4</h3>
                    <ul>
                        <li>{Variables?.Discovery_Q4}</li>
                    </ul>
                </div>
                <div>
                    <h3>Discovery Q5</h3>
                    <ul>
                        <li>{Variables?.Discovery_Q5}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default DiscoveryQuestions;