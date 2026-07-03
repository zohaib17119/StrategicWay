import Styles from "./styles.module.scss"
const people = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/people.png"
const connect = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/connect.png"
const target = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/target.png"
const speed = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/speed.png"

const BlendingHuman = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SWOTAnalysis} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={people} alt="people" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.HumanRoleStatement || 'Your people define the vision.'}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={connect} alt="connect" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.AIDataStatement || 'I connect decisions to data in real time.'}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={target} alt="target" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.AIActionStatement || 'I recommend next best actions based on collective goals.'}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={speed} alt="speed" />
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.AISpeedStatement || 'I enable speed and consistency across departments.'}</li>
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
export default BlendingHuman;