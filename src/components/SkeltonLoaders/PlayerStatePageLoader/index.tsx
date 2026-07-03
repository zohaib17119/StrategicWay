import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import styles from './styles.module.scss';  // Include necessary styles

const PlayerPageSkeleton = () => {
    return (
        <div className={styles.skeletonContainer}>
            {/* Player Header */}
            <div className={styles.skeletonHeader}>
                <Skeleton circle={true} height={150} width={150} />
                <div className={styles.skeletonPlayerInfo}>
                    <Skeleton height={45} width={350} />
                    <Skeleton height={30} width={200} />
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.skeletonTabs}>
                <Skeleton height={30} width={100} />
                <Skeleton height={30} width={100} />
                <Skeleton height={30} width={100} />
                <Skeleton height={30} width={100} />
            </div>
            <div className={styles.skeletonTable}>
                {[...Array(1)].map((_, i) => (
                    <div className={styles.skeletonTableRow} key={i}>
                        <Skeleton height={60} width={"100%"} />
                    </div>
                ))}
            </div>
            {/* Stats Boxes */}
            <div className={styles.skeletonStats}>
                {[...Array(8)].map((_, i) => (
                    <div className={styles.skeletonStatBox} key={i}>
                        <Skeleton height={80} width={110} />
                    </div>
                ))}
            </div>
            <div className={styles.skeletonPlayerFilter}>
                    <Skeleton height={45} width={200} />
                    <Skeleton height={45} width={200} />
            </div>
            {/* Table */}
            <div className={styles.skeletonTable}>
                {[...Array(3)].map((_, i) => (
                    <div className={styles.skeletonTableRow} key={i}>
                        <Skeleton height={50} width={"100%"} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlayerPageSkeleton;
