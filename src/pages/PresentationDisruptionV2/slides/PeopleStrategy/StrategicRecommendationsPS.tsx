import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const StrategicRecommendationsPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.StrategicRecommendations} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <h2>1</h2>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3  style={{color:'var(--primary)'}}>Priority recommendation 1</h3>
                            <ul  style={{color:'var(--primary)'}}>
                                <li><TooltipCustom content={Variables?.Recommendation1} icon={<span>{Variables?.Recommendation1}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'#1e70a0'}}>
                            <h2>2</h2>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{color:'#1e70a0'}}>Priority recommendation 2</h3>
                            <ul style={{color:'#1e70a0'}}>
                                <li><TooltipCustom content={Variables?.Recommendation2} icon={<span>{Variables?.Recommendation2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} style={{backgroundColor:'var(--secondary)'}}>
                            <h2>3</h2>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 style={{color:'var(--secondary)'}}>Priority recommendation 3</h3>
                            <ul style={{color:'var(--secondary)'}}>
                                <li><TooltipCustom content={Variables?.Recommendation3} icon={<span>{Variables?.Recommendation3}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapborder}`}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Quick win examples</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.QuickWin1} icon={<span>{Variables?.QuickWin1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.QuickWin2} icon={<span>{Variables?.QuickWin2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>90-day targets</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Target1} icon={<span>{Variables?.Target1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Target2} icon={<span>{Variables?.Target2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxfull}`}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Resource inputs: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.ResourcesNeeded} icon={<span>{Variables?.ResourcesNeeded}</span>} /></li>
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
export default StrategicRecommendationsPS;