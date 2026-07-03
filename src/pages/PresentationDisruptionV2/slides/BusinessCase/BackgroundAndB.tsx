import Styles from "./styles.module.scss"

const BackgroundAndB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            {/* <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div> */}
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}  ${Styles.BackgroundAndB}  ${Styles.CompanyProfileSB}`}>
               <div className={Styles.ParentWrap}>
                    <div className={Styles.ChildLeft}>
                        <h2>Background and context</h2>
                        <h3>Why Now?</h3>
                    </div>
                    <div className={Styles.ChildBoxWrap}>
                        <div className={`${Styles.ChildBox} ${Styles.ChildFull}`} >
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Timeline </h3>
                                <ul>
                                    <li>{Variables?.Implementation_Timeline}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Key Milestones </h3>
                                <ul>
                                    <li>{Variables?.Milestone_List}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildFulBox}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Owners and Dependencies</h3>
                                <ul>
                                    <li>{Variables?.Owners_And_Critical_Paths}</li>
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
export default BackgroundAndB;