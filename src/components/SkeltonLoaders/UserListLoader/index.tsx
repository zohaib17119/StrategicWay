import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'


function UserListLoader() {
  return (
    <div className='d-block w-100'>
      <div className='mt-3 mb-3 w-100'>
        <Skeleton height={30}  />
      </div>
      <div className='mt-3 mb-3 w-100'>
        <Skeleton height={30}  />
      </div>
      <div className='mt-3 mb-3 w-100'>
        <Skeleton height={30}  />
      </div>
      <div className='mt-3 mb-3 w-100'>
        <Skeleton height={30}  />
      </div>
      <div className='mt-3 mb-3 w-100'>
        <Skeleton height={30}  />
      </div>
      <div className='mt-3 mb-3 w-100'>
        <Skeleton height={30}  />
      </div>
    </div>
  );
} 

export default UserListLoader;
