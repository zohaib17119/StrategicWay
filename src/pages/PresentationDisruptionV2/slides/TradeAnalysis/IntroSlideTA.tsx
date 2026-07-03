import Styles from "./styles.module.scss"

const IntroSlideTA = ({ Variables, BackgroundImage }: any) => {
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2>{Variables?.Client_Name}</h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <div>
                    {Variables?.Title?.length > 0 ? <h1>{Variables?.Title}</h1> : null}
                </div>
                <div>
                    {Variables?.Subtitle?.length > 0 ? <h2>{Variables?.Subtitle}</h2> : null}
                    {Variables?.Trading_Team?.length > 0 ? <h2>Teams: {Variables?.Trading_Team} → {Variables?.Acquiring_Team}</h2> : null}
                </div>
                <div>
                    {Variables?.Date?.length > 0 ? <h4>Date: {Variables?.Date}</h4> : null}
                    {Variables?.Date?.length > 0 ? <h4>Presented By:{Variables?.Presented_By}</h4> : null}
                </div>
            </div>
        </div>
    )
}

export default IntroSlideTA;