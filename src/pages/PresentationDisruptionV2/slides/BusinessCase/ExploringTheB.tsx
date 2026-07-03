import Styles from "./styles.module.scss"
const ExploringTheB = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ExploringTheB}  ${Styles.RegulatoryAndPolicyCM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h2>A</h2>
                            <h3 className={Styles.ChildBoxTitle}> {Variables?.Option_One_Name} </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul >
                                <li>{Variables?.Evaluation_Criteria}</li>
                                <li>{Variables?.Evaluation_Criteria}</li>
                                <li>{Variables?.Evaluation_Criteria}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h2>B</h2>
                            <h3 className={Styles.ChildBoxTitle}>{Variables?.Option_Two_Name}  </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Evaluation_Criteria}</li>
                                <li>{Variables?.Evaluation_Criteria}</li>
                                <li>{Variables?.Evaluation_Criteria}</li>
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
export default ExploringTheB;