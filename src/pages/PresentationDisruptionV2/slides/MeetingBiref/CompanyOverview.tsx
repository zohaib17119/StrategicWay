import Styles from "./styles.module.scss"

const CompanyOverview = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                
                <div>
                    <h3>Industry & Market Position</h3>
                    <ul>
                        <li>{Variables?.Market_Positioning}</li>
                    </ul>
                </div>
                <div>
                    <h3>Revenue & Growth</h3>
                    <ul>
                        <li>{Variables?.Revenue_Growth}</li>
                    </ul>
                </div>
                <div>
                    <h3>Recent News & Developments</h3>
                    <ul>
                        <li>{Variables?.Recent_Updates}</li>
                    </ul>
                </div>
                <div>
                    <h3>Current Strategic Initiatives</h3>
                    <ul>
                        <li>{Variables?.Key_Priorities}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default CompanyOverview;