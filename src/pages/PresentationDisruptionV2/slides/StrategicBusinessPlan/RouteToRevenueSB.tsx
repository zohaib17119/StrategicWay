import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const customer = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/customer.svg"
const message = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/message.svg"
const price = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/price.svg"
const retention = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/retention.svg"
const RouteToRevenueSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RouteToRevenueSB} ${Styles.StrategicSWOTSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <img fetchPriority="high" decoding="async"src={customer} alt="customer" />
                            <h3 className={Styles.ChildBoxTitle}>Customer Channel</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--secondary)'}}>
                                <li><TooltipCustom content={Variables?.Customer_Channel} icon={<span>{Variables?.Customer_Channel}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <img fetchPriority="high" decoding="async"src={message} alt="message" />
                            <h3 className={Styles.ChildBoxTitle}>Messaging Strategy</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'#1e70a0'}}>
                                <li><TooltipCustom content={Variables?.Messaging_Strategy} icon={<span>{Variables?.Messaging_Strategy}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <img fetchPriority="high" decoding="async"src={price} alt="price" />
                            <h3 className={Styles.ChildBoxTitle}>Pricing Model</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul style={{color:'var(--primary)'}}>
                                <li><TooltipCustom content={Variables?.Pricing_Model} icon={<span>{Variables?.Pricing_Model}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <img fetchPriority="high" decoding="async"src={retention} alt="retention" />
                            <h3 className={Styles.ChildBoxTitle}>Retention Plan</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Retention_Plan} icon={<span>{Variables?.Retention_Plan}</span>} /></li>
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
export default RouteToRevenueSB;