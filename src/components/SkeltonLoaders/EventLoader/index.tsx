import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function EventLoader() {
    return (
        <div className='mt-3 mb-3 py-4'>
            <Skeleton height={50} width={200} />
            <Skeleton height={30} width={150} />
            <div className='mt-4 pt-4'>
                <Skeleton height={30} width={500} />
            </div>
            <div className='mt-4 pt-4'>
                <Skeleton height={20} width={200} />
            </div>
            <div className="mt-4 dflexCenter gap-4">
                <Skeleton circle={true} width={100} height={100} />
                <Skeleton circle={true} width={100} height={100} />
                <Skeleton circle={true} width={100} height={100} />
            </div>

            <div className='mt-4 pt-4'>
                <Skeleton height={20} width={200} />
            </div>
            <div className="mt-4 dflexCenter gap-4">
                <Skeleton circle={true} width={100} height={100} />
                <Skeleton circle={true} width={100} height={100} />
                <Skeleton circle={true} width={100} height={100} />
            </div>
        </div>
    );
}

export default EventLoader;