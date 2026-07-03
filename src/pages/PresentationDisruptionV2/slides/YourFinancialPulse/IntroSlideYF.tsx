import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const IntroSlideYF = ({ Variables, BackgroundImage }: any) => {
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
                <div>
                    {Variables?.Subtitle?.length > 0 ? <h2><TooltipCustom content={Variables?.Subtitle} icon={<span>{Variables?.Subtitle}</span>} /></h2> : null}
                </div>
                <div className={Styles.date}>
                    {Variables?.CompanyName?.length > 0 ? <h4><TooltipCustom content={Variables?.CompanyName} icon={<span>{Variables?.CompanyName}</span>} /></h4> : null}
                    {Variables?.WeekStartDate?.length > 0 ? <h4><TooltipCustom content={Variables?.WeekStartDate} icon={<span>{Variables?.WeekStartDate}</span>} /></h4> : null}
                    {Variables?.OwnerFirstName?.length > 0 ? <h4><TooltipCustom content={Variables?.OwnerFirstName} icon={<span>{Variables?.OwnerFirstName}</span>} /></h4> : null}
                </div>
            </div>
        </div>
    )
}

export default IntroSlideYF;