import Styles from "./styles.module.scss"
const ComprehensiveBreakdownSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>1</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>Part I: {Variables?.Part_I}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>2</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>Part II: {Variables?.Part_II}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>3</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>Part III: {Variables?.Part_III}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>4</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li> Part IV: {Variables?.Part_IV}</li>
                                    </ul>
                                </div>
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
export default ComprehensiveBreakdownSM;