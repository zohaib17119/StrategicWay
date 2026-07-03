import Styles from "./styles.module.scss"

const ProgramOverviewGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}  `}>
                <h4>Degree Program: </h4>
                <ul>
                    <li>{Variables?.Degree_Program}</li>
                </ul>
                <h4>Major:</h4>
                <ul>
                    <li>{Variables?.Major}</li>
                </ul>
                <h4>Advisor:</h4>
                <ul>
                    <li>{Variables?.Advisor}</li>
                </ul>
                <h4>Start Term: </h4>
                <ul>
                    <li>{Variables?.Start_Term}</li>
                </ul>
                <h4>Credits Required: </h4>
                <ul>
                    <li>{Variables?.Credits_Required}</li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ProgramOverviewGS;