import Styles from "./styles.module.scss"

const WhatTechB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}  ${Styles.WhatTechB}  ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>System Needs: </h3>
                            <ul>
                                <li>{Variables?.Platform_Or_Tooling}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Integration Considerations:</h3>
                            <ul>
                                <li>{Variables?.Data_Or_Infra_Summary}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildFull}`} >
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Timeline to Launch: </h3>
                            <ul>
                                <li>{Variables?.Tech_Enablement_Timeline}</li>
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
export default WhatTechB;