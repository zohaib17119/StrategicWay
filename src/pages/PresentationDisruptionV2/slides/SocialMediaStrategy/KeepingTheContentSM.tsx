import Styles from "./styles.module.scss"
const review = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/review.png"
const brand = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/brand.png"
const version = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/version.png"

const KeepingTheContentSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ backgroundColor:'var(--white)',border:'0.2cqw solid black'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={review} alt="review" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Review Process</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Review_Process}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ backgroundColor:'var(--white)',border:'0.2cqw solid #1e70a0'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={brand} alt="brand" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'#1e70a0'}}>Brand Compliance</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Brand_Compliance}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox} style={{ backgroundColor:'var(--white)',border:'0.2cqw solid var(--primary)'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={version} alt="version" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Version Control</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Version_Control}</li>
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
export default KeepingTheContentSM;