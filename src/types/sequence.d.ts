import { Pagination } from "src/types/api";
import { ILocation } from "./global";



export interface ISequence {
  _id: string;
  contacts: [{
    contact: Contacts,
    status: string
  }]
  tasks: any[]
  name: string
  status: string
  businessId: string
  isDeleted: boolean
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: string
}
interface Contacts {
  _id: string;
  name: string
  phoneNumber: number
  profilePicUrl: string
  jobTitle: string
  apolloId: string
  businessId: string
  email: string
  isDeleted: boolean
  linkedinUrl: string
  organization: {
    apolloId: string,
    linkedinUrl: string,
    name: string,
    phoneNumber: number
  }
  location: {
    city: string,
    country: string,
    state: string
  }
}
