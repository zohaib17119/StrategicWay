import Styles from "./styles.module.scss"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/appendix-overview.png"

const AppendixOverviewAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.KeyAreasSF} ${Styles.AppendixOverviewAI} `}>
                <div className={Styles.wrap}>
                    <div className={Styles.child}>
                        <img src={arrow} alt="arrow" />
                        <h4>Appendix:</h4>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>A</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.AppendixA} </h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.two}`}>
                            <h5>B</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.AppendixB}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.third}`}>
                            <h5>C</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.AppendixC}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.four}`}>
                            <h5>D</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.AppendixD}</h4>
                        </div>
                        <div className={`${Styles.first} ${Styles.square} ${Styles.five}`}>
                            <h5>E</h5>
                            <h4 className={`${Styles.globalScrollBar}`}>{Variables?.AppendixE}</h4>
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

export default AppendixOverviewAI;