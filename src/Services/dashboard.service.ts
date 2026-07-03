/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import requests from './http.service';
import { newRobiServer } from './httpRobi.service';
import { getCurrentMonthAndYear } from "src/utils/date";
import { getDateRange } from 'src/utils/fromDateToDateCal';
import { IDashboardAnalyzeDataPayload } from 'src/types/dashboard';
import { ServerlessSharedSurvey } from './httpServerless.service';

const DashboardService = {


    geteENPSScore(data: { dateFilter?: string }): Promise<AxiosResponse> {
        return ServerlessSharedSurvey.get(`/surveyresponse/enps?dateFilter=${data?.dateFilter ? data?.dateFilter : getCurrentMonthAndYear()}`);
    },

    getNPSScore(): Promise<AxiosResponse> {
        let { fromDate, toDate } = getDateRange('all')
        return requests.get(`/after-sales-response/nps?fromDate=${fromDate}&toDate=${toDate}`);
    },

    fetchDashboardAnalyze(data: IDashboardAnalyzeDataPayload): Promise<AxiosResponse> {
        return newRobiServer.post(`/robi/analyze-dashboard`, data);
    },
};

export default DashboardService;
