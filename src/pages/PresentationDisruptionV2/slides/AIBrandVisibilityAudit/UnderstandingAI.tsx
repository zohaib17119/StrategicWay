import Styles from "./styles.module.scss"
const UnderstandingAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ObjectivesB}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'16/6',gap:'2cqw'}}>
                    <div className={`${Styles.ChildBox} bg-white`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0`}>Strategic Focus Areas</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul >
                                <li>{Variables?.StrategicFocus}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} bg-white`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--dark-primary)' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0`}>Why It Matters</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul >
                                {/* <li>These forces are redefining visibility and decision-making</li> */}
                                <li>{Variables?.WhyItMatters}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} bg-white`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0`}>Competitive Edge</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                {/* <li>Knowing where your brand stands — and how to rise</li> */}
                                <li>{Variables?.CompetitiveEdge}</li>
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
export default UnderstandingAI;