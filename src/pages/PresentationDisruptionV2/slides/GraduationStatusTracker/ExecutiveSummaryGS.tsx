import Styles from "./styles.module.scss"
const ExecutiveSummaryGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RegulatoryAndPolicyCM} ${Styles.ExecutiveSummaryGS}`}>
                <div className={Styles.ChildBoxWrapFull}>
                    <div className={Styles.ChildBox} style={{width:"100%"}}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--black)'}} className={Styles.ChildBoxTitle}>GPA:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--black)'}}>
                                <li>{Variables?.Current_GPA}</li>
                            </ul>
                        </div>
                    </div>
                </div>                
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--secondary)'}} className={Styles.ChildBoxTitle}>Credits Completed</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--secondary)'}}>
                                <li>{Variables?.Completed_Credits}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'#1e70a0'}} className={Styles.ChildBoxTitle}>Requirements Met</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li>{Variables?.Requirements_Met}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--primary)'}} className={Styles.ChildBoxTitle}>Projected Graduation Date</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li>{Variables?.Projected_Graduation}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--black)'}} className={Styles.ChildBoxTitle}>Key Remaining Items</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--black)'}}>
                                <li>{Variables?.Key_Remaining_Items}</li>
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
export default ExecutiveSummaryGS;