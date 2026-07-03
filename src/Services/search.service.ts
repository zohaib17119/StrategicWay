/* eslint-disable @typescript-eslint/no-explicit-any */
// @ts-ignore
import { Pagination } from 'src/types/api';
// @ts-ignore
import requests from './http.service';
import axios, { AxiosResponse } from 'axios'
// @ts-ignore
import { IDirectMessage } from 'src/types';
import { ServerlessSharedGoals, ServerlessSharedRecruitment, ServerlessSharedUser } from './httpServerless.service';


const SearchServices = {
    // typesense search
    search(endPoint: string, body: any): Promise<AxiosResponse> {
      if (endPoint === "/recruitment/job/search" || endPoint === "/recruitment/job-application/search") {
        return ServerlessSharedRecruitment.post(endPoint, body);
      }
      return ServerlessSharedRecruitment.post(`${endPoint}`, body);
    },
    searchDepartments(body: {departmentName:string}): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/department/${body.departmentName}/getDepartmentByName`);
      },
      searchRoles(body: {roleName:string}): Promise<AxiosResponse> {
        return ServerlessSharedUser.get(`v1/roles/${body.roleName}/getRoleByName`);
      },
      // search in db
      searchInDB(endPoint:string, pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return requests.get(`${endPoint}?page=${pagination.page}&limit=${pagination.limit}&query=${pagination.query}`);
      },
      // Global search across all entities
      globalSearch(params: { search: string; type?: string; page?: number; perPage?: number; sortBy?: string; filterType?: string }): Promise<AxiosResponse> {
        return requests.get('/global-search', { params });
      },
    };
    
    export default SearchServices;
    
    
    
    interface IFetchDirectChatSearchedMessagesResponse {
      document: IDirectMessage 
    }
    
    export const fetchDirectChatSearchedMessages = async (
      text,
      chatId,
      businessId
    ): Promise<{data: IFetchDirectChatSearchedMessagesResponse[]} | null> => {
      
    const VITE_APP_SEARCH = import.meta.env.VITE_APP_SEARCH_URL;
    const body = {
        query: text,
        query_by: "text",
        filtered_by: `businessId:${businessId} && chatId:${chatId}`
      };

    try {
      const res = await axios.get(`${VITE_APP_SEARCH}/chat/search-messages-by-firebase-chatId/${businessId}/${chatId}?searchText=${text}`);
  
      console.log("res.data",res.data);
      return {data : res?.data?.data?.messages};
    }
  
    catch (err) {
      console.log(err);
      return null;
    }
  };
  
