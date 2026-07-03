import { Pagination } from "src/types/api";
import { ILocation } from "./global";

interface IMeta {
  companySize: { _id: string, value: string, title: string, label: string },
  revenue: { _id: string, value: string, title: string, label: string },
  generation: { _id: string, value: string, title: string, label: string },
  educationLevel: { _id: string, value: string, title: string, label: string },
  gender: { _id: string, value: string, title: string, label: string },
  purchasingHabits: string[],
  decisionMakingProcess: string[],
  productUsage: string[],
  challenges: string[],
  goals: string[],
  keyMessages: string[],
  valueProposition: string,
  toneAndStyle: string,
  income: string,
  lifeStyle: string[],
  interest: string[],
  brandLoyalty: string[],
  usageRate: string[],
  location: ILocation,
}

export interface IPersona {
  _id: string;
  title: string,
  industries?: string[],
  channels?: string[],
  jobTitles?: string[],
  industryIds?: string[],
  channelIds?: string[],
  jobTitleIds?: string[],
  meta: IMeta
}