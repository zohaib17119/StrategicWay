import requests from './http.service';
import { AxiosResponse } from 'axios';

const ProductStatisticsService = {
  getProductStatistics({ category = '%Y-%m-%d', fromDate = null, toDate = null }: { category: any, fromDate: any, toDate: any }): Promise<AxiosResponse> {
    return requests.get(`/sales-assistant/productStatitics?category=${category}&fromDate=${fromDate}&toDate=${toDate}`);
  },
};

export default ProductStatisticsService;
