import Styles from "./styles.module.scss"

const OversightThatB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            {/* <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div> */}
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}  ${Styles.BackgroundAndB}  ${Styles.CompanyProfileSB}`}>
               <div className={Styles.ParentWrap}>
                    <div className={Styles.ChildLeft}>
                        <h2>Oversight That Drives Accountability</h2>
                    </div>
                    <div className={Styles.ChildBoxWrap}>
                        <div className={`${Styles.ChildBox} ${Styles.ChildFull}`} >
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Governance Structure:  </h3>
                                <ul>
                                    <li>{Variables?.Governance_Framework}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Monitoring Approach:</h3>
                                <ul>
                                    <li>{Variables?.MonitGovernance_Frameworkoring_Cadence}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildFulBox}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3>Reporting Lines:</h3>
                                <ul>
                                    <li>{Variables?.Stakeholder_Roles_And_Oversight}</li>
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
export default OversightThatB;