import Styles from "./styles.module.scss"

const IntroSlide = ({ Logo, meetingType, Variables, BackgroundImage }: any) => {
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2>{Variables?.Client_Name}</h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <div>
                    {/* {meetingType.length > 0 ? <h1>{meetingType}</h1> : null} */}
                    {Variables?.Title.length > 0 ? <h1>{Variables?.Title}</h1> : null}
                    {Variables?.Client_Name.length > 0 ? <h1>{Variables?.Client_Name}</h1> : null}
                </div>
                {Variables?.Subtitle.length > 0 ? <h2>{Variables?.Subtitle}</h2> : null}
                {Variables?.Date.length > 0 ? <h4>{Variables?.Date}</h4> : null}
            </div>
        </div>
    )
}

export default IntroSlide