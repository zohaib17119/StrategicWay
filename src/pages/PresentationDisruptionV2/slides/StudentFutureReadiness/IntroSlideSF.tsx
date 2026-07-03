import Styles from "./styles.module.scss"

const IntroSlideSF = ({ Variables, BackgroundImage }: any) => {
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
                    <h4>Student Name: <span className="graphik-reg">{Variables?.Student_Name}</span> </h4>
                    <h4>Assessment Date:: <span className="graphik-reg">{Variables?.Assessment_Date}</span> </h4>
                    <h4>Prepared By: <span className="graphik-reg">Tuskegee Career Intelligence, your Strategic Advisor</span></h4>
                </div>
            </div>
        </div>
    )
}

export default IntroSlideSF;