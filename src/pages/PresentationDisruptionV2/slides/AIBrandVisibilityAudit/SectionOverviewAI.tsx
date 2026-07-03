import Styles from "./styles.module.scss"
const SectionOverviewAI = ({ Variables }) => {
    console.log("VariablesVariables ", Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ObjectivesB}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'16/6'}}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{marginTop:'6cqh'}} className="text-center graphik-reg c-secondary">AI Brand Presence Score Overview</h3>
                            <ul>
                                <li>{Variables?.Focus1}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--dark-primary)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{marginTop:'6cqh',color:'var(--dark-primary)'}} className="text-center graphik-reg">AI Brand Presence Score Overview</h3>
                             <ul>
                                <li>{Variables?.Focus2}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{marginTop:'6cqh'}} className="text-center graphik-reg c-primary">AI Brand Presence Score Overview</h3>
                             <ul>
                                <li>{Variables?.Focus3}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{marginTop:'6cqh'}} className="text-center graphik-reg">AI Brand Presence Score Overview</h3>
                             <ul>
                                <li>{Variables?.Focus4}</li>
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
export default SectionOverviewAI;