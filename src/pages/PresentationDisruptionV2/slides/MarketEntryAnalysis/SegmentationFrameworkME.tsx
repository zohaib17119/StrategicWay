import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const SegmentationFrameworkME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.PurposeAndVisionSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Segment 1</h3>
                            <ul className="c-white">
                                <li><TooltipCustom content={Variables?.Segment_1} icon={<span>{Variables?.Segment_1}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor: '#1e70a0'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className="c-white" style={{margin:'2cqw 0'}}>Segment 2</h3>
                            <ul className="c-white">
                                <li><TooltipCustom content={Variables?.Segment_2} icon={<span>{Variables?.Segment_2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Segmentation Criteria</h3>
                            <ul >
                                <li><TooltipCustom content={Variables?.Segmentation_Criteria} icon={<span>{Variables?.Segmentation_Criteria}</span>} /></li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`} style={{marginTop:'1%'}}>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <h3 className={Styles.ChildBoxTitle}>Strategic Implication</h3>
                            <ul >
                                <li><TooltipCustom content={Variables?.Strategic_Implication} icon={<span>{Variables?.Strategic_Implication}</span>} /></li>
                            </ul>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default SegmentationFrameworkME;