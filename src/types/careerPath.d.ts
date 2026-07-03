import { Pagination } from "src/types/api";
import { ILocation } from "./global";



export interface IJobLevel {
  _id: string
  order: number
  status: string
  title: string;
  description: string;
}
export interface ICareerPath {
  _id: string
  businessId: string
  isDeleted: boolean
  jobLevels: IJobLevel[]
}
