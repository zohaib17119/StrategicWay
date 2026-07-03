import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const IntroSlideFS = ({ Variables, BackgroundImage }: any) => {
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2>
                    <TooltipCustom
                        content={Variables?.Client_Name}
                        icon={<span>{Variables?.Client_Name}</span>}
                    />
                </h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <div>
                    {Variables?.Title?.length > 0 ? (
                        <h1>
                            <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                        </h1>
                    ) : null}
                    {/* {Variables?.Client_Name?.length > 0 ? <h1>{Variables?.Client_Name}</h1> : null} */}
                </div>
                {Variables?.Subtitle?.length > 0 ? (
                    <h2>
                        <TooltipCustom
                            content={Variables?.Subtitle}
                            icon={<span>{Variables?.Subtitle}</span>}
                        />
                    </h2>
                ) : null}
                {Variables?.Date?.length > 0 ? (
                    <h4>
                        <TooltipCustom content={Variables?.Date} icon={<span>{Variables?.Date}</span>} />
                    </h4>
                ) : null}
            </div>
        </div>
    )
}

export default IntroSlideFS;