import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ReconciliationGraphLoader = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      minHeight: 350,
      padding: '32px 0',
      background: 'white',
      borderRadius: 16
    }}>
      {/* Heading bar */}
     
      {/* Circle graph skeleton */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 32 }}>
        <Skeleton circle width={240} height={240} />
      </div>
      {/* Legend boxes */}
      <div style={{ display: 'flex', gap: 32, marginTop: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Skeleton width={60} height={16} borderRadius={6} />
          <Skeleton width={40} height={12} borderRadius={6} style={{ marginTop: 6 }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Skeleton width={60} height={16} borderRadius={6} />
          <Skeleton width={40} height={12} borderRadius={6} style={{ marginTop: 6 }} />
        </div>
      </div>
    </div>
  );
};

export default ReconciliationGraphLoader;