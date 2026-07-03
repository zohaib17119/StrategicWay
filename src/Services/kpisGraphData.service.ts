import requests from './http.service';
import { AxiosResponse } from 'axios';

const KpisGraphDataService = {
  getKpisGraphData(fromDate: number, toDate: number): Promise<AxiosResponse> {
    return requests.get(`/sales-assistant/kpisGraphData?fromDate=${fromDate}&toDate=${toDate}`);
  },
};

export default KpisGraphDataService;
