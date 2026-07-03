import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { fetchKpisGraphData } from '../../store/apps/kpisGraphData';

export const useKpisGraphData = () => {
  const dispatch = useDispatch<AppDispatch>();
  const kpisGraphData = useSelector((state: RootState) => state.kpisGraphData);

  const getKpisGraphData = async (fromDate: number, toDate: number) => {
    try {
      await dispatch(fetchKpisGraphData({ fromDate, toDate })).unwrap();
    } catch (error) {
      console.error('Failed to fetch KPIs graph data:', error);
    }
  };

  return {
    kpisGraphData,
    getKpisGraphData,
  };
};
