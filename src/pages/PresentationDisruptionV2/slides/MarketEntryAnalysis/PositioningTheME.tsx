import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Positioning the Brand to Win
// Layout: Teal/gradient blue background, 2×2 grid of equal boxes
// Each box: centered label + content, light teal boxes on gradient background

const PositioningTheME = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.PositioningME_Slide}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.PositioningME_Grid}`}>
                <div className={Styles.PositioningRow}>
                    <div className={Styles.PositioningBox}>
                        <div className={Styles.PositioningBoxInner}>
                            <h3>Brand Promise:</h3>
                            <p><TooltipCustom content={Variables?.Brand_Promise} icon={<span>{Variables?.Brand_Promise}</span>} /></p>
                        </div>
                    </div>
                    <div className={Styles.PositioningBox}>
                        <div className={Styles.PositioningBoxInner}>
                            <h3>Positioning Statement:</h3>
                            <p><TooltipCustom content={Variables?.Positioning_Statement} icon={<span>{Variables?.Positioning_Statement}</span>} /></p>
                        </div>
                    </div>
                </div>
                <div className={Styles.PositioningRow}>
                    <div className={Styles.PositioningBox}>
                        <div className={Styles.PositioningBoxInner}>
                            <h3>Tone and Voice:</h3>
                            <p><TooltipCustom content={Variables?.Tone_and_Voice} icon={<span>{Variables?.Tone_and_Voice}</span>} /></p>
                        </div>
                    </div>
                    <div className={Styles.PositioningBox}>
                        <div className={Styles.PositioningBoxInner}>
                            <h3>Tagline or Key Message:</h3>
                            <p><TooltipCustom content={Variables?.Tagline} icon={<span>{Variables?.Tagline}</span>} /></p>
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
export default PositioningTheME;