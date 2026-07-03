import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const RecommendationsYF = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryYF} ${Styles.CurrentForecastYF} ${Styles.AccountsPayableYF} ${Styles.AccountsReceivableYF} ${Styles.RecommendationsYF} `}>
                <div className={Styles.mainCont}>
                    <div className={Styles.midContainer}>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapfirst}`} style={{backgroundColor:'var(--secondary)'}}>
                            <h4>1</h4>
                        </div>
                        <div className={`${Styles.contentWrap} ms-0`} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                            <h4 className="text-start"><TooltipCustom content={Variables?.Action1Title} icon={<span>{Variables?.Action1Title}</span>} /></h4>
                            <ul className="text-start">
                                <li><TooltipCustom content={Variables?.Action1Why} icon={<span>{Variables?.Action1Why}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap}>
                            <h5 className=" text-start" style={{color: 'var(--secondary)'}}>What Robi can do to help</h5>
                            <ul className="text-start">
                                <li><TooltipCustom content={Variables?.Action1Help} icon={<span>{Variables?.Action1Help}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.midContainer}>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapfirst}`} style={{backgroundColor:'var(--dark-primary)'}}>
                            <h4>2</h4>
                        </div>
                        <div className={`${Styles.contentWrap} ms-0`} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                            <h4 className="text-start"><TooltipCustom content={Variables?.Action2Title} icon={<span>{Variables?.Action2Title}</span>} /></h4>
                            <ul className="text-start">
                                <li><TooltipCustom content={Variables?.Action2Why} icon={<span>{Variables?.Action2Why}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap}>
                            <h5 className=" text-start" style={{color: 'var(--secondary)'}}>What Robi can do to help</h5>
                            <ul className="text-start">
                                <li><TooltipCustom content={Variables?.Action2Help} icon={<span>{Variables?.Action2Help}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.midContainer}>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapfirst}`} style={{backgroundColor:'var(--primary)'}}>
                            <h4>3</h4>
                        </div>
                        <div className={`${Styles.contentWrap} ms-0`} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                            <h4 className="text-start"><TooltipCustom content={Variables?.Action3Title} icon={<span>{Variables?.Action3Title}</span>} /></h4>
                            <ul className="text-start">
                                <li><TooltipCustom content={Variables?.Action3Why} icon={<span>{Variables?.Action3Why}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap}>
                            <h5 className=" text-start" style={{color: 'var(--secondary)'}}>What Robi can do to help</h5>
                            <ul className="text-start">
                                <li><TooltipCustom content={Variables?.Action3Help} icon={<span>{Variables?.Action3Help}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>  
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default RecommendationsYF;