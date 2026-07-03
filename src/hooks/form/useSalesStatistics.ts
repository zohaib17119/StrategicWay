import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { fetchPageViews, fetchProductSalesStatistics, fetchCallSalesStatistics, fetchUniqueVisitorsContacts } from '../../store/apps/salesStatistics';

export const useSalesStatistics = () => {
  const dispatch = useDispatch<AppDispatch>();
  const salesStatistics = useSelector((state: RootState) => state.salesStatistics);

  const getProductSalesStatistics = async (data: { fromDate: number, toDate: number }) => {
    dispatch(fetchProductSalesStatistics(data));
  };
  const getCallSalesStatistics = async (data: { fromDate: number, toDate: number }) => {
    dispatch(fetchCallSalesStatistics(data));
  };
  const getUniqueVisitorsContacts = async () => {
    dispatch(fetchUniqueVisitorsContacts());
  };
  const getPageViews = async () => {
    dispatch(fetchPageViews());
  };

  return {
    productSalesStatistics: salesStatistics.productSalesStatistics,
    salesStatistics: salesStatistics.salesCallStatistics,
    uniqueVisitors: salesStatistics.uniqueVisitors,
    uniqueContacts: salesStatistics.uniqueContact,
    pageViews: salesStatistics.pageViews,
    getPageViews,
    getProductSalesStatistics,
    getCallSalesStatistics,
    getUniqueVisitorsContacts
  };
};