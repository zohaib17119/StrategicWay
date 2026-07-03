export interface DataParams {
  [key: string]: string;

}

export interface Pagination {
  page: number
  limit: number
  query?: string
}

export interface DateFilter {
  startDate: string
  endDate: string
}

export interface MonthFilter {
  month: string
}