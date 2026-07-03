import Styles from "./styles.module.scss"

const IntroSlideAI = ({ Variables, BackgroundImage }: any) => {
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2>{Variables?.Client_Name}</h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <h1>
                    {Variables?.Title?.length > 0 ? <h1>{Variables?.Title}</h1> : null}
                </h1>
                <h2>
                    {Variables?.Scene_Title?.length > 0 ? Variables?.Scene_Title : null}
                </h2>
                <div>
                    <h4>{Variables?.Client_Name?.length > 0 ? `${Variables?.Client_Name}` : null}</h4> 
                    <h4>{Variables?.IndustrySector?.length > 0 ? `${Variables?.IndustrySector}` : null}</h4> 
                    <h4>{Variables?.CurrentDate?.length > 0 ? `${Variables?.CurrentDate}` : null}</h4> 
                    <h4>{Variables?.Prepared_By?.length > 0 ? `${Variables?.Prepared_By}` : null}</h4> 
                </div>
            </div>
        </div>
    )
}

export default IntroSlideAI;