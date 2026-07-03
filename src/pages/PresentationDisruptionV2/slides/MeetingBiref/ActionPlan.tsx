import Styles from "./styles.module.scss"
const ActionPlan = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainerInBoxes}>
                <div className={Styles.ChildBox} style={{ backgroundColor: '#E2EBF0', padding: '2% 4%' }}>
                    <div className={Styles.ChildBoxTitleBox} style={{ justifyContent: 'left' }}>
                        <h3 className={Styles.ChildBoxTitle} style={{ color: 'black' }}>Immediate Next Steps</h3>
                    </div>
                    <div className={Styles.ChildBoxBulletContainer} >
                        <ul style={{ fontSize: '1.8cqw' }}>
                            <li>Document Meeting Notes & Key Takeaways.</li>
                            <li>Follow-Up Email & Supporting Materials.</li>
                            <li>Internal Strategy Alignment for Next Engagement.</li>
                        </ul>
                    </div>

                </div>
                <div className={Styles.ChildBox} style={{ backgroundColor: '#E2EBF0', padding: '2% 4%' }}>
                    <div className={Styles.ChildBoxTitleBox} style={{ justifyContent: 'left' }}>
                        <h3 className={Styles.ChildBoxTitle} style={{ color: 'black' }}>Long-Term Engagement Plan</h3>
                    </div>
                    <div className={Styles.ChildBoxBulletContainer} >
                        <ul style={{ fontSize: '1.8cqw' }}>
                            <li>Develop ongoing touchpoints based on client priorities.</li>
                            <li>Schedule a follow-up call or demo session.</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default ActionPlan;