import requests from './http.service';
import { AxiosResponse } from 'axios';

const SalesStatisticsService = {
  getSalesProductStatistics({ fromDate, toDate }: { fromDate: number, toDate: number }): Promise<AxiosResponse> {
    return requests.get(`/sales-assistant/get/salesCallStatistics?fromDate=${fromDate}&toDate=${toDate}`);
  },
  getSalesCallStatistics({ fromDate, toDate }: { fromDate: number, toDate: number }): Promise<AxiosResponse> {
    return requests.get(`/sales-assistant/get/salesCallStatistics?fromDate=${fromDate}&toDate=${toDate}`);
  },
  getUniqueVisitorsContacts(): Promise<AxiosResponse> {
    return requests.get('/sales-assistant/unique-visitors-and-new-contacts');
  },
  getPageViews(): Promise<AxiosResponse> {
    return requests.get('/sales-assistant/pageViews');
  },
};

export default SalesStatisticsService;