import Styles from "./styles.module.scss"
const career = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/yoursupport.png"
const YourSupportSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.YourSupportSF}  ${Styles.MarketingStrategy} `}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className={`${Styles.first} ${Styles.list}`}>
                            <h4>Career Resources: </h4>
                            <h5 className={`${Styles.globalScrollBar}`}>{Variables?.Career_Resources}</h5>
                        </div>
                        <div className={`${Styles.second} ${Styles.list}`}>
                            <h4>Technology Requirements: </h4>
                            <h5 className={`${Styles.globalScrollBar}`}>{Variables?.Technology_Requirements}</h5>
                        </div>
                        <div className={`${Styles.three} ${Styles.list}`}>
                            <h4>Professional Development: </h4>
                            <h5 className={`${Styles.globalScrollBar}`}>{Variables?.Professional_Development}</h5>
                        </div>
                        <div className={`${Styles.four} ${Styles.list}`}>
                            <h4>Student Life Resources:</h4>
                            <h5 className={`${Styles.globalScrollBar}`}>{Variables?.Student_Life_Resources}</h5>
                        </div>
                        <div className={`${Styles.five} ${Styles.list}`}>
                            <h4>Academic Resources: </h4>
                            <h5 className={`${Styles.globalScrollBar}`}>{Variables?.Academic_Resources}</h5>
                        </div>
                        <img fetchPriority="high" decoding="async"src={career} alt="career" />
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none',background:'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul className={`${Styles.listScrollBar} ${Styles.globalScrollBar}`}>
                                    <li><b>Financial Investment Schedule: </b>
                                        <ul>
                                            <li>{Variables?.Financial_Investment_Schedule}</li>
                                        </ul>
                                    </li>
                                    <li><b>Investment Breakdown:</b>
                                        <ul>
                                            <li>{Variables?.Investment_Breakdown}</li>
                                        </ul>
                                    </li>
                                    <li><b>Support Network: </b>
                                        <ul>
                                            <li>{Variables?.Support_Network}</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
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
export default YourSupportSF;