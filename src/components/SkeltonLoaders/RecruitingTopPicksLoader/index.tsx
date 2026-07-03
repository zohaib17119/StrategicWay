import styles from './styles.module.scss';
function DashboardTopPicksLoader() {
    return (
        <div className={styles.topPick}>
            <div className='d-flex align-items-center'>
                <div className={styles.playerImg}>

                </div>
                <div className={styles.playerstats}>
                    <div className={styles.playername}></div>
                    <div className={styles.playerno}></div>
                </div>

            </div>
            <div className='d-flex gap-2'>
                <div className={styles.score}></div>
                <div className={styles.score}></div>
                <div className={styles.score}></div>
            </div>

        </div>
    );
}

export default DashboardTopPicksLoader;