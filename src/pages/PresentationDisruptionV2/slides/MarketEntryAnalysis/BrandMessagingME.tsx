import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const BrandMessagingME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RegulatoryAndPolicyCM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--secondary)',width:'83%'}} className={Styles.ChildBoxTitle}>Brand Positioning Statement</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--secondary)'}}>
                                <li><TooltipCustom content={Variables?.Brand_Positioning} icon={<span>{Variables?.Brand_Positioning}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'#1e70a0',width:'83%'}} className={Styles.ChildBoxTitle}>Messaging Pillar 1</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li><TooltipCustom content={Variables?.Messaging_Pillar_1} icon={<span>{Variables?.Messaging_Pillar_1}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{color:'var(--primary)',width:'83%'}} className={Styles.ChildBoxTitle}>Messaging Pillar 2</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li><TooltipCustom content={Variables?.Messaging_Pillar_2} icon={<span>{Variables?.Messaging_Pillar_2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 style={{width:'83%'}} className={Styles.ChildBoxTitle}>Channel Execution</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Channel_Execution} icon={<span>{Variables?.Channel_Execution}</span>} /></li>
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
export default BrandMessagingME;