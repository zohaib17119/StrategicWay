import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const ExecutionTimelineSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ExecutionTimelineSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ backgroundColor: 'var(--secondary)' }}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <div className={Styles.count} style={{borderColor:'var(--secondary)'}}>
                                <h2>1</h2>
                            </div>
                            <h3 className={Styles.ChildBoxTitle}>Initiative Name</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul style={{color:'var(--secondary)'}}>
                                <li><TooltipCustom content={Variables?.Initiative_Name} icon={<span>{Variables?.Initiative_Name}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}style={{ backgroundColor: '#1e70a0' }}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <div className={Styles.count} style={{borderColor:'#1e70a0'}}>
                                <h2>2</h2>
                            </div>
                            <h3 className={Styles.ChildBoxTitle}>Milestone</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li><TooltipCustom content={Variables?.Milestone} icon={<span>{Variables?.Milestone}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ backgroundColor: 'var(--primary)' }}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <div className={Styles.count} style={{borderColor:'var(--primary)'}}>
                                <h2>3</h2>
                            </div>
                            <h3 className={Styles.ChildBoxTitle}>Owner</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li><TooltipCustom content={Variables?.Owner} icon={<span>{Variables?.Owner}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ backgroundColor: 'var(--black)' }}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <div className={Styles.count} style={{borderColor:'var(--black)'}}>
                                <h2>4</h2>
                            </div>
                            <h3 className={Styles.ChildBoxTitle}>Outcome</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Outcome} icon={<span>{Variables?.Outcome}</span>} /></li>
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
export default ExecutionTimelineSB;