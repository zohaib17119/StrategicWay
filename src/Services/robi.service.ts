import robiService, { newRobiServer } from './httpRobi.service';
import axios, { AxiosResponse } from 'axios'
import { IGetPhoneNumberAction, RobiRecommendationsPayload } from 'src/types/robi'
import { ICloneVoices } from "src/types/robi";
import requests from './http.service';
import { ServerlessSharedBusiness, ServerlessSharedCrm } from './httpServerless.service';


const heygen = import.meta.env.VITE_APP_HEYGEN_URL;

interface IRobiSession {
  "userId": string,
  "sessionId": string,
  "sessionType": string,
  "sessionStatus": string,
  "businessId": string,
  "createdBy": string,
  "updatedBy": string,
}

const Services = {
  chat(body: { query: string, user_role?: string, user_id?: string, business_id?: string, }): Promise<AxiosResponse> {
    return robiService.post(`/chat`, body);
  },
  getChatHistory(body: { user_id?: string, business_id?: string, }): Promise<AxiosResponse> {
    return robiService.post(`/retrieve-chat-history`, body);
  },
  getRecommendationsFromRobi(body: RobiRecommendationsPayload): Promise<AxiosResponse> {
    return newRobiServer.post(`/recommendation`, body);
  },
  survey(body: any): Promise<AxiosResponse> {
    return robiService.post(`/survey`, body);
  },
  chatWithFilter(body: { title: string, selectedText: string }): Promise<AxiosResponse> {
    return robiService.post(`/analyze-text`, body);
  },
  getCloneVoices(query: ICloneVoices): Promise<AxiosResponse> {
    return newRobiServer.get(`/voice/elevenlabs/voices?category=${query.type || 'all'}`, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  addCloneVoices(formData: any): Promise<AxiosResponse> {
    return newRobiServer.post(`/voice/elevenlabs/clone-voice`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getRobiPhoneNumber(body: IGetPhoneNumberAction): Promise<AxiosResponse> {
    return newRobiServer.post(`/vapi/phone-number`, body)
  },
  updatePhoneNumber(body: { phone: string }): Promise<AxiosResponse> {
    return ServerlessSharedBusiness.patch(`/business/set-phone/for/business`, body)

  },
  enableCloneVoices(body: any): Promise<AxiosResponse> {
    return axios.post(`${heygen}/v1/third_party/voice.enable`, body)
  },
  streamChat(body: { query: string, systemPrompt?: string, collection_list?: string[] }): Promise<AxiosResponse> {
    return robiService.post(`/generate-response`, body);
  },
  robiCallSessions(body: { businessId: string }): Promise<AxiosResponse> {
    return robiService.post(`/robi/call-stats-byBusinessId`, body)
  },
  startSession(body: IRobiSession): Promise<AxiosResponse> {
    return robiService.post(`/robi/session`, body).then((response) => {
      return response?.data;
    });
  },
  endSession(sessionId: string): Promise<AxiosResponse> {
    return robiService.put(`/robi/end-session/${sessionId}`).then((response) => {
      return response?.data;
    });
  },

  addCrmVoicemail(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCrm.post(`/v1/crm/voicemail`, body);
  },

};

export default Services;
