import Styles from "./styles.module.scss"
const backup = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/buildingp.png"

const BuildingProfessionalSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BuildingProfessionalSF}  `}>
                <div className={Styles.wrap}>
                    <div className={`${Styles.child} ${Styles.left}`}>
                        <div className={`${Styles.imgSection}`}>
                            <img fetchPriority="high" decoding="async"src={backup} alt="backup" />
                        </div>
                        <div className={`${Styles.content} ${Styles.contentFisrt}`}>
                            <h4>VIP Connections </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li><span className="c-red">Goal</span> : {Variables?.VIP_Connections_Goal} </li>
                                <li><span className="c-red">Targets</span>: {Variables?.VIP_Target_1}, {Variables?.VIP_Target_2}, {Variables?.VIP_Target_3} </li>
                                <li><span className="c-red">Strategy</span>: {Variables?.VIP_Strategy} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.content} ${Styles.contentSecond}`}>
                            <h4>Peers </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li><span className="c-red">Goal</span>: {Variables?.Professional_Peers_Goal} </li>
                                <li><span className="c-red">Targets</span>: {Variables?.Peers_Target_1}, {Variables?.Peers_Target_2}, {Variables?.Peers_Target_3} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.content} ${Styles.contentThird}`}>
                            <h4>Support Team </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li><span className="c-red">Goal</span>: {Variables?.Support_Team_Goal} </li>
                                <li><span className="c-red">Targets</span>: {Variables?.Support_Target_1}, {Variables?.Support_Target_2}, {Variables?.Support_Target_3} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.content} ${Styles.four}`}>
                            <h4>Monthly Goals:  </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li>{Variables?.Monthly_Goals} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.content} ${Styles.five}`}>
                            <h4>Networking Platforms: </h4>
                            <ul className={`${Styles.globalScrollBar}`} >
                                <li>{Variables?.Networking_Platforms} </li>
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

export default BuildingProfessionalSF;