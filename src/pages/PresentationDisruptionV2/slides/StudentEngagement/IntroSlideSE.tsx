import Styles from "./styles.module.scss"

const IntroSlideSE = ({ Variables, BackgroundImage }: any) => {
    console.log('varaibles...', Variables)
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
                {Variables?.Subtitle?.length > 0 ? <h2>{Variables?.Subtitle}</h2> : null}
                <div>
                    <h4>{Variables?.Presentation_Date?.length > 0 ? `${Variables?.Presentation_Date}` : null}</h4> 
                    <h4>{Variables?.Prepared_By?.length > 0 ? `${Variables?.Prepared_By}` : null}</h4> 
                </div>
            </div>
        </div>
    )
}

export default IntroSlideSE;