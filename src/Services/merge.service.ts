import requests from "./http.service";

import { AxiosResponse } from "axios";
import { ServerlessSharedBusiness } from "./httpServerless.service";

const MergeServices = {

  createLinkToken(
    email: string,
    orgName: string,
    id: string,
    type: "hris" | "crm" | "accounting"
  ): Promise<AxiosResponse<any, any>> {

    return ServerlessSharedBusiness.post("/merge/createLinkToken", {
      merge: {
        endUserEmailAddress: email,
        endUserOrganizationName: orgName,
        endUserOriginId: id,
        categories: ["hris", "crm", "accounting"],
        linkExpiryMins: 30,
      },
      type: type
    });

  },

  getAccountToken(publicToken: string, businessId: string, type: "hris" | "crm" | "accounting"): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBusiness.post("/merge/getAccountToken", {
      publicToken: publicToken,
      businessId: businessId,
      type: type
    });

  },

  getEmployees(accountToken: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBusiness.post("/merge/getEmployees", {
      accountToken: accountToken,
    });
  },

  disconnectMerge(LinkType: "hris" | "crm" | "accounting"): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBusiness.post(`/merge/disconnectMerge?LinkType=${LinkType}`);
  },


  getMSData(accountToken: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBusiness.post("/merge/getMSData", {
      accountToken: accountToken,
    });
  },

  getAccountingData(accountToken: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBusiness.post("/merge/getInvoices", {
      accountToken: accountToken,
    });
  },

};

export default MergeServices;
