import styles from './styles.module.scss';

const PlayerAvatarLoader= () => {
  return (
    <div className={styles.skeletonContainer}>
      <div className={styles.skeletonProfileImage}></div>
      <div className={styles.skeletonTextContainer}>
        <div className={styles.skeletonName}></div>
        <div className={styles.skeletonPosition}></div>
      </div>
    </div>
  );
};

export default PlayerAvatarLoader;
