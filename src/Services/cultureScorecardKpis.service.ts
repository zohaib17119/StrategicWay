import requests from './http.service';
import { AxiosResponse } from 'axios'

const cultureScorecardService = {
  getAllScorecardKpis(fromDate: any = null, toDate: any = null): Promise<AxiosResponse> {
    return requests.get(`/after-sales-response/get/kpis/data?fromDate=${fromDate}&toDate=${toDate}`);
  }
};

export default cultureScorecardService;