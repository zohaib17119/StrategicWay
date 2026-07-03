import requests from './http.service';
import { AxiosResponse } from 'axios'
import { Pagination } from 'src/types/api';
import robiService, { newRobiServer } from './httpRobi.service';
import { IContact, ICrmActivityForm, ICrmListForm, ICrmDealsForm, CrmActivityTypesTypes, ICrmCall } from 'src/types/crm';
import type { ICreateCall } from 'src/types/robiService';
import { ServerlessSharedCrm, ServerlessSharedSequence, ServerlessSharedSocialStrategy } from './httpServerless.service';


const CrmServices = {
  getAll(pagination: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/contact?page=${pagination.page}&limit=${pagination.limit}&${pagination.query}`);

  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/contact/${id}`);
  },
  getByExternalId(externalId: string, source: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/contact/get/by-external-id?externalId=${externalId}&source=${source}`);
  },
  add(body: IContact): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/contact', body);
  },
  addContactsByFile(body: { contacts: IContact[] }): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/contact/addByFile', body);
  },
  update(id: string, body: IContact): Promise<AxiosResponse> {
    return ServerlessSharedCrm.put(`/v1/contact/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/contact/${id}`);
  },
  getRobiCallList(pagination: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/call?page=${pagination.page}&limit=${pagination.limit}&${pagination.query}`);
  },
  getCrmCallListById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/call?contactId=${id}`);
  },
  getOneCrmCallById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/call/${id}`);
  },
  deleteCrmCallById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/crm/call/${id}`);
  },
  getKnowledgeBase(): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/knowledgebase`);
  },
  getRobiCallCenterStats(): Promise<AxiosResponse> {
    return newRobiServer.get(`/call-center/stats`);
  },
  createCall(body: ICreateCall): Promise<AxiosResponse> {
    return newRobiServer.post(`/call-center/call`, body);
  },
  addCrmCall(body: { name: ICrmCall[] }): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/call', body);
  },
  addCrmCallKnowledgeBase(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/knowledgebase', body.formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  updateSiteWebbound(body: any): Promise<AxiosResponse> {
    return requests.post('/webbound', body);
  },


  // CRM List APIS
  getAllCrmLists(): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/list`);
  },
  getCrmListById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/list/${id}`);
  },
  addCrmList(body: ICrmListForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/list', body);
  },
  updateCrmList(id: string, body: ICrmListForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.put(`/v1/crm/list/${id}`, body);
  },
  deleteCrmList(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/crm/list/${id}`);
  },
  addListByFile(body: { title: string, contacts: IContact[] }): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/list/addByFile', body);
  },
  updateListByFile(id: string, body: { title: string, contacts: IContact[] }): Promise<AxiosResponse> {
    return ServerlessSharedCrm.put(`/v1/crm/list/updateByFile/${id}`, body);
  },
  updateSequenceForCRMContactsList(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedSequence.patch(`/v1/sequence/add-to-sequence`, body);
  },


  getAllGoogleEmails(pagination: Pagination, nextPageToken?: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/crm/activity/google/emails?limit=${pagination.limit}&query=${pagination.query}&nextPageToken=${nextPageToken}`,);
  },

  getGoogleEmailAttachments(messageId: string, attachmentId: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post(`/crm/activity/google/email/attachments`, {
      messageId, attachmentId
    });
  },


  deleteCrmEmail(messageId: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/crm/activity/email/${messageId}`,);
  },


  connectGoogleAccount(body: { code: string }): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/activity/google/auth', body);
  },

  connectYouTubeAccount(body: { code: string }): Promise<AxiosResponse> {
    return ServerlessSharedSocialStrategy.post('/social-auth/auth/youtube/callback', body);
  },
  connectGmbAccount(body: { code: string }): Promise<AxiosResponse> {
    return ServerlessSharedSocialStrategy.post('/social-auth/auth/gmb/callback', body);
  },
  connectGmbAccountGroup(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSocialStrategy.post('/social-auth/gmb/save-account', body);
  },

  uploadVideoToYouTube(file: File, metadata: { title: string; description?: string; privacyStatus?: string }): Promise<AxiosResponse> {
    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', metadata.title);
    if (metadata.description) formData.append('description', metadata.description);
    if (metadata.privacyStatus) formData.append('privacyStatus', metadata.privacyStatus);
    return ServerlessSharedSocialStrategy.post('/social-auth/post/youtube', formData);
  },


  getEmailAccDetails(accountType: "GOOGLE" | "MICROSOFT"): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get('/v1/crm/activity/email-account-details');
  },


  // Outlook Account APIS
  connectOutlookAccount(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get('/v1/crm/activity/outlook/auth');
  },


  getAllOutlookEmails(contactEmail: string, nextLink?: string, sentNextLink?: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post(`/v1/crm/activity/outlook/emails?contactEmail=${contactEmail}&nextLink=${nextLink}&sentNextLink=${sentNextLink}`, {
      contactEmail,
      nextLink,
      sentNextLink
    });

  },

  // ?? CRM ACTIVITY ?? 
  addCrmActivity(body: ICrmActivityForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/activity', body);
  },

  getAllCrmActivities(contactId: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/activity/${contactId}`);
  },

  deleteCrmActivity(id: string, type?: CrmActivityTypesTypes): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/crm/activity/${id}?type=${type}`);
  },

  updateCrmActivity(id: string, body: ICrmActivityForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.put(`/v1/crm/activity/${id}`, body);
  },


  /////////---------->  CRM Deals APIs  <----------/////////
  getAllCrmDeals(pagination: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/deal?page=${pagination.page}&limit=${pagination.limit}&${pagination.query}`);
  },
  addCrmDeal(body: ICrmDealsForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/deal', body);
  },
  deleteCrmDeal(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/crm/deal/${id}`);
  },
  getDealyId(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/deal/${id}`);
  },
  updateCrmDeal(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCrm.patch(`/v1/crm/deal/${id}`, body);
  },


  // ?? CRM DEALS ACTIVITY ?? 
  addCrmDealActivity(body: ICrmActivityForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/deal-activity', body);
  },

  getAllCrmDealActivities(dealId: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/deal-activity/deal/${dealId}`);
  },

  deleteCrmDealActivity(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.delete(`/v1/crm/deal-activity/${id}`);
  },

  updateCrmDealActivity(id: string, body: ICrmActivityForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.put(`/v1/crm/deal-activity/${id}`, body);
  },

  updateCrmStats(): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/contact/stats`);
  },

  getCrmStats(): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/activity/analytics`);
  },

  initManualCall(to: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/call/manual-call?identity=${to}`);
  },

  disconnectUserEmail(): Promise<AxiosResponse> {
    return ServerlessSharedCrm.patch(`/v1/crm/activity/disconnect-email`, {});
  },

  // SMS
  sendMsgFromCrm(body: ICrmActivityForm): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post('/v1/crm/activity/sms', body);
  },
  // get the voice mail for robi call center
  getAllCrmVoiceMail(query: string): Promise<AxiosResponse> {
    return ServerlessSharedCrm.get(`/v1/crm/voicemail?${query}`);
  },
  getCampaignStatus(body: any): Promise<AxiosResponse> {
    return robiService.post('/retreive-voicemail-campaign-options', body);
  },

};

export default CrmServices;
