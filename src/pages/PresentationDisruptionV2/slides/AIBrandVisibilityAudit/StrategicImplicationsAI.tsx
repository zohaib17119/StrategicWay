import Styles from "./styles.module.scss"
const StrategicImplicationsAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.DefiningTheRightSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={`${Styles.ChildBoxWrap} align-items-center`} style={{aspectRatio:'22/2',gap:'1.5cqw'}}>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)',borderColor: 'var(--secondary)',width:'50%' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`}>
                            <ul className="w-100">
                                <li> <b>{Variables?.Focus_1}</b></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)', borderColor: '#1e70a0',marginLeft:'1cqw',width:'50%' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`} >
                            <ul className="w-100">
                                <li> <b>{Variables?.Focus_2}</b></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)', borderColor: 'var(--primary)',marginLeft:'3cqw',width:'50%'}}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`} >
                            <ul className="w-100">
                                <li> <b>{Variables?.Focus_3}</b></li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} justify-content-center`} style={{clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)',marginLeft:'4cqw',width:'50%'  }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex gap-1`} >
                            <ul className="w-100">
                                <li> <b>{Variables?.Focus_4}</b></li>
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
export default StrategicImplicationsAI;