import { Pagination } from "src/types/api";
import { ILocation } from "./global";



export interface IeNPS {
  detractor: number;
  eNpsScore: number;
  passive: number;
  promotor: number;
  questionName: string;
  AvgEnpsScore: string;
  detractorPercent: string;
  passivePercent: string;
  promotorPercent: string;
}

export interface INPS {
  promotor: number;
  passive: number;
  detractor: number;
  questionName: string;
  AvgNpsScore: number;
  promotorPercent: number;
  detractorPercent: number;
  passivePercent: number;
  NpsScore: number;
}

export interface IDashboardAnalyzeData {
  cultureScorecard: string;
  nps: string;
  conclusion: string;
  query_response: string;
}

export interface IDashboardAnalyzeDataPayload {
  query?: string;
  filters?: {
    start_date: string;
    end_date: string;
    facility_name: string;
  } | null;
  businessId: string;
  userId: string;
  dashboardType: string;
}

