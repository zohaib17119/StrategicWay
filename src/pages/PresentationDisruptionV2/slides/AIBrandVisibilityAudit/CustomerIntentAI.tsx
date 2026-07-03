import Styles from "./styles.module.scss"
const CustomerIntentAI = ({ Variables }) => {
    console.log("VariablesVariablesVariablesVariables123123", Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ObjectivesB}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'16/4',gap:'0.5cqw'}}>
                    <div className={Styles.ChildBox} style={{height:'40cqh'}}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)',height:'30cqh'}}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0 text-center`}>{Variables?.Focus_1}</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{height:'40cqh',marginTop:"6cqw"}}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--dark-primary)',height:'30cqh' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0 text-center`}>{Variables?.Focus_2}</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{height:'40cqh'}}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)',height:'30cqh' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0 text-center`}>{Variables?.Focus_3}</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{height:'40cqh',marginTop:"4cqw"}}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)',height:'30cqh' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0 text-center`}>{Variables?.Focus_4}</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{height:'40cqh'}}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)',height:'30cqh' }}>
                            <h3 className={`${Styles.ChildBoxTitle} m-0`}>{Variables?.Focus5}</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            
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
export default CustomerIntentAI;