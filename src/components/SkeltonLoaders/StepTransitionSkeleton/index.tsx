import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import ModuleCardsSkeletonLoader from 'src/components/SkeltonLoaders/ModuleCardsSkeletonLoader';

function StepTransitionSkeleton({ step }: { step: number }) {
    const inputHeight = 56;
    const pillRadius = inputHeight / 2;

    if (step === 1) {
        return (
            <div>
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
            </div>
        );
    }

    if (step === 2) {
        return (
            <div>
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
                <Skeleton height={140} className='mb-3' />
                <Skeleton height={inputHeight} className='mb-3' style={{ borderRadius: pillRadius }} />
            </div>
        );
    }

    if (step === 3) {
        return (
            <div>
                <Skeleton height={36} className="mb-4" />
                <ModuleCardsSkeletonLoader />
            </div>
        );
    }

    return null;
}

export default StepTransitionSkeleton;
