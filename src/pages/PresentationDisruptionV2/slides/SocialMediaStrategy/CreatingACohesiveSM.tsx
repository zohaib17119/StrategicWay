import Styles from "./styles.module.scss"
const CreatingACohesiveSM = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RegulatoryAndPolicyCM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'#439cb8d1'}}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--white)'}} className={Styles.ChildBoxTitle}>Visual Style: </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul >
                                <li>{Variables?.Visual_Style}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'#439cb8d1'}}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--white)'}} className={Styles.ChildBoxTitle}>Brand Assets: </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Brand_Assets}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'#439cb8d1'}}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--white)'}} className={Styles.ChildBoxTitle}>Format Adaptation: </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Format_Adaptation}</li>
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
export default CreatingACohesiveSM;