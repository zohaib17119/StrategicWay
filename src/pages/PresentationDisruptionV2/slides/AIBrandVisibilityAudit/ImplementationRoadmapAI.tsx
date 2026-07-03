import Styles from "./styles.module.scss"
const Arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/implementationroadmap.png"

const ImplementationRoadmapAI = ({Variables}) => {
    console.log("123456789123456789",Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.SummaryOfKey} ${Styles.ImplementationRoadmapAI}`}>     
                <div className={Styles.SummaryImage}>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingOne}`}>
                        <h3>Deployment Roadmap</h3>
                        <h4 style={{width:"17cqw"}}>{Variables?.Focus_1}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingTwo}`}>
                        <h3>Execution Priorities</h3>
                        <h4 style={{width:"17cqw"}}>{Variables?.Focus_2}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} ${Styles.ImageHeadingThree}`}>
                        <h3>Team Ownership</h3>
                        <h4 style={{width:"17cqw"}}>{Variables?.Focus_3}</h4>
                    </div>
                    <div className={`${Styles.ImageHeading} text-center ${Styles.ImageHeadingFour}`}>
                        <h3>Timeline Alignment</h3>
                        <h4 style={{width:"17cqw"}}>{Variables?.Focus_4}</h4>
                    </div>
                    <img src={Arrow} alt="Arrow" />
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ImplementationRoadmapAI;