import Styles from "./styles.module.scss"

const IntroSlideB = ({ Variables, BackgroundImage }: any) => {
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2>{Variables?.Client_Name}</h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <div>
                    {Variables?.Business_Case_Title?.length > 0 ? <h1>{Variables?.Business_Case_Title}</h1> : null}
                </div>
                {Variables?.Subtitle_or_Project_Tagline?.length > 0 ? <h2>{Variables?.Subtitle_or_Project_Tagline}</h2> : null}
                <div>
                    <h4>{Variables?.Presentation_Date?.length > 0 ? `${Variables?.Presentation_Date}` : null}</h4> 
                </div>
            </div>
        </div>
    )
}

export default IntroSlideB;