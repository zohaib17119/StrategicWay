import Styles from "./styles.module.scss"

const IntroSlideSM = ({ Variables, BackgroundImage }: any) => {
    return (
        <div className={Styles.slideMain} style={{ backgroundImage: `url(${BackgroundImage})` }}>
            <div className={Styles.topHeading}>
                <h2>{Variables?.Client_Name}</h2>
                <hr />
            </div>
            <div className={Styles.heading1}>
                <div>
                    <h1>{Variables.Title}</h1>
                    {/* {Variables?.Title?.length > 0 ? <h1>{Variables?.Title}</h1> : null} */}
                </div>
                {/* {Variables?.Subtitle?.length > 0 ? <h2>{Variables?.Subtitle}</h2> : null} */}
                <h2>{Variables?.Subtitle}</h2>
                <div>
                    <h4>Date: {Variables?.Date?.length > 0 ? `${Variables?.Date}` : null}</h4> 
                    <h4>Presented By: {Variables.Presented_By}</h4> 
                </div>
            </div>
        </div>
    )
}

export default IntroSlideSM;