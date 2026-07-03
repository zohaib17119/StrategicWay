import Styles from "./styles.module.scss"

const TableOfContentsGS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsSM}`}>
                <div className={Styles.tableList}>
                    <div>
                        <div className={`${Styles.insight} ${Styles.listBorder}`}>
                            <ul>
                                <li>Executive Summary</li>
                                <li>Graduation Goals</li>
                                <li>Program Overview</li>
                                <li>Credit Completion Status</li>
                                <li>General Education Completion</li>
                                <li>Major Requirements</li>
                                <li>Capstone/Thesis Status</li>
                                <li>GPA & Academic Standing</li>
                                <li>Administrative Checkpoints</li>
                                <li>Projected Graduation Timeline</li>
                                <li>Recommendations & Next Steps</li>
                                <li>Q&A Discussion</li>
                                <li>Thank You</li>
                                <li>Appendix: Transcript Snapshot & Tools</li>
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

export default TableOfContentsGS;
