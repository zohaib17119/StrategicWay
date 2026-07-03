//SalesAssistant Data Types
export interface IUserInfo {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export interface IMetaData {
  ImportantNamesMentioned: string;
  ImportantNumberMentioned: string;
  ImportantEmailsMentioned: string;
  ShippingAddress: string;
  AnySecondaryNumberMentioned: string;
}

export interface ICallDetail {
  _id: string;
  startTime: string;
  endTime: string;
  duration: number;
  callType: string;
  summary: string;
  interestedProduct: string;
  callCost: number;
  dudaProductLink: string | null;
  assistantId: string;
  transcriptId: string;
  userInfo: IUserInfo;
  metaData: IMetaData;
  callActions: string[];
  outCome: string;
  source: string;
  status: string;
  conversation: string;
  recordingUrl: string;
  callerId: string;
  businessId: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  contactInfo: {
    name: string
  }
  __v: number;
}
