import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function RewardCardListLoader() {
  return (
    <>
      <div className='d-flex justify-content-between w-100'>
        <Skeleton height={220} width={220} className="pl-4"/>
        <Skeleton height={220} width={220}/>
        <Skeleton height={220} width={220}/>
        <Skeleton height={220} width={220}/>
      </div>
      <div className='d-flex justify-content-between mt-3 w-100'>
        <Skeleton height={220} width={220}/>
        <Skeleton height={220} width={220}/>
        <Skeleton height={220} width={220}/>
        <Skeleton height={220} width={220}/>
      </div>
    </>
  );
}

export default RewardCardListLoader;