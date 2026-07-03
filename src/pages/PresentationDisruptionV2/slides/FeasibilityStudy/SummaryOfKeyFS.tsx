import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/summary.png"

const SummaryOfKeyFS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom
                        content={Variables?.Title}
                        icon={<span>{Variables?.Title}</span>}
                    />
                </h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.SummaryOfKey}`}>     
                <div className={Styles.SummaryImage}>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingOne}`}>
                        <h3>Technology Gaps</h3>
                        <h4>
                            <TooltipCustom
                                content={Variables?.Tech_Challenges}
                                icon={<span>{Variables?.Tech_Challenges}</span>}
                            />
                        </h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingTwo}`}>
                        <h3>Organizational Resistance</h3>
                        <h4>
                            <TooltipCustom
                                content={Variables?.Org_Barriers}
                                icon={<span>{Variables?.Org_Barriers}</span>}
                            />
                        </h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingThree}`}>
                        <h3>Financial Constraints</h3>
                        <h4>
                            <TooltipCustom
                                content={Variables?.Financial_Limits}
                                icon={<span>{Variables?.Financial_Limits}</span>}
                            />
                        </h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingFour}`}>
                        <h3>Legal Complexity</h3>
                        <h4>
                            <TooltipCustom
                                content={Variables?.Legal_Hurdles}
                                icon={<span>{Variables?.Legal_Hurdles}</span>}
                            />
                        </h4>
                    </div>
                    <img fetchPriority="high" decoding="async"src={Arrow} alt="Arrow" />
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom
                        content={Variables?.Client_Name}
                        icon={<span>{Variables?.Client_Name}</span>}
                    />
                </h4>
            </div>
        </div>
    )
}

export default SummaryOfKeyFS;