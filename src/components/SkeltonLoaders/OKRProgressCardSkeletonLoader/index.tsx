import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function OKRProgressCardSkeleton() {
  return (
    <>
      {[...Array(3)].map((el, i) => {
        return (
          <div key={`OKR-Loader-${i}`} className="mb-3">
            {/* Main card wrapper with same styling as original */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '10px',
              boxShadow: '0px 4px 10px 0px #0000001A',
              width: '100%',
              margin: '10px 0px',
              padding: '20px 20px 10px 20px'
            }}>
              
              {/* Header with status and dots menu */}
              <div className="d-flex justify-content-between mb-2">
                <div>
                  <Skeleton height={16} width={80} />
                </div>
                <div>
                  <Skeleton circle={true} width={20} height={20} />
                </div>
              </div>

              {/* Title */}
              <div className="mb-3">
                <Skeleton height={24} width="75%" />
              </div>

              {/* Due date and progress percentage */}
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <Skeleton height={14} width={120} />
                </div>
                <div className="d-flex align-items-center gap-1">
                  <Skeleton height={30} width={40} />
                  <Skeleton height={12} width={70} />
                </div>
              </div>

              {/* Progress bar */}
              <div className="mb-3">
                <Skeleton height={10} style={{ borderRadius: '20px' }} />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default OKRProgressCardSkeleton;