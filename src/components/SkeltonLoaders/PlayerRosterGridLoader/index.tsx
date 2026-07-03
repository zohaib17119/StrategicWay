import styles from './styles.module.scss';

const CardGridLoader = ({ rows = 2 }) => {
  const placeholders = Array.from({ length: 4 }); 
  const rowArray = Array.from({ length: rows });

  return (
    <>
      {rowArray.map((_, rowIndex) => (
        <div key={rowIndex} className={styles.loaderContainer}>
          {placeholders.map((_, index) => (
            <div key={index} className={styles.skeletonCard}>
              <div className={styles.skeletonImage}></div>
              <div className={styles.skeletonDetails}>
                <div className={styles.skeletonText}></div>
                <div className={styles.skeletonTextSmall}></div>
              </div>
              <div className={styles.skeletonButton}></div>
            </div>
          ))}
        </div>
      ))}
    </>
  );
};

export default CardGridLoader;
