import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const IntroSlideME = ({ Variables, BackgroundImage }: any) => {
    console.log('varaibles...', Variables)
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <div>
                    {Variables?.Title?.length > 0 ? <h1><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h1> : null}
                </div>
                {Variables?.Subtitle?.length > 0 ? <h2><TooltipCustom content={Variables?.Subtitle} icon={<span>{Variables?.Subtitle}</span>} /></h2> : null}
                <div>
                    <h4>{Variables?.Date?.length > 0 ? `${Variables?.Date}` : null}</h4> 
                </div>
            </div>
        </div>
    )
}

export default IntroSlideME;