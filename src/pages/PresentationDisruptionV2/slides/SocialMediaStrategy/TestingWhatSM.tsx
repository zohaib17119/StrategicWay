import Styles from "./styles.module.scss"
const vari = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/vari.png"
const method = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/method.png"
const success = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/success.png"

const TestingWhatSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.MarketingStrategy} ${Styles.TestingWhatSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxBorder}`} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async" src={vari} alt="monitor" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Variables to Test</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Variables_To_Test}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async" src={method} alt="method" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Testing Method</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Testing_Method}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxFull}>
                    <div className={Styles.ChildBox} >
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async" src={success} alt="success" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Success Criteria</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Success_Criteria}</li>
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
export default TestingWhatSM;