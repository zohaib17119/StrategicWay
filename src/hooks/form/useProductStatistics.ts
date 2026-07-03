import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { fetchProductStatistics } from '../../store/apps/productStatistics';

export const useProductStatistics = () => {
  const dispatch = useDispatch<AppDispatch>();
  const productStatistics = useSelector((state: RootState) => state.productStatistics);

  const getProductStatistics = async (data:any) => {
    try {
      await dispatch(fetchProductStatistics(data)).unwrap();
    } catch (error) {
      console.error('Failed to fetch product statistics:', error);
    }
  };

  return {
    productStatistics,
    getProductStatistics,
  };
};
