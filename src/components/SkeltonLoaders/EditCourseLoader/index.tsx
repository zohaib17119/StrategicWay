import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const EditCourseLoader = () => {
    return (
        <div className='d-flex mt-3 justify-content-center w-100'>
            <div className="d-flex gap-5 w-100 justify-content-center">
                    <div className="w-75">
                        <div className='mt-2 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={200} />
                        </div>
                    </div>
                    <div className="w-25">
                         <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={200} />
                        </div>
                        <div className='mt-3 mb-4 w-100'>
                            <Skeleton height={60} />
                        </div>
                    </div>
            </div>
        </div>
    )
}

export default EditCourseLoader;