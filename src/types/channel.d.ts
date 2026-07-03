import { Pagination } from "src/types/api";
import { ILocation } from "./global";



export interface IChannel {
  _id: string;
  name: string
  title:string
  businessId: string
  isDeleted: boolean
}
