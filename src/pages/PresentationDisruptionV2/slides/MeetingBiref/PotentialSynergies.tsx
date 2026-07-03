import Styles from "./styles.module.scss"

const PotentialSynergies = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>
                <div>
                    <ul>
                        <li>{Variables?.Tax_Advisory_Services}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Audit_and_Assurance}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Sustainability_Consulting}</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>{Variables?.Mergers_and_Acquisitions}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default PotentialSynergies;