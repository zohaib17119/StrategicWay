import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import styles from './styles.module.scss';

const renderContentBlocks = (count) => {
  return Array.from({ length: count }).map((_, index) => (
    <div className={styles.content} key={index}>
      <Skeleton height={30} width={400} style={{ marginBottom: '10px' }} />
      <Skeleton count={5} />
    </div>
  ));
};

const PageContentSkeletonLoader = () => {
  return (
    <div className={styles.pageSkeleton}>
      <header className={styles.header}>
        <Skeleton height={40} width={200} />
      </header>
      {renderContentBlocks(4)}
    </div>
  );
};

export default PageContentSkeletonLoader;
