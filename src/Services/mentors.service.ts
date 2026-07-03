/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosResponse } from "axios";
import { MentorInterface } from "src/types/mentors";
import { ServerlessSharedCommunity } from "./httpServerless.service";

const MentorsServices = {
  getAmityUser(
    userId: string,
    accessToken: string,
  ): Promise<AxiosResponse<any, any>> {
    return axios
      .get('https://api.us.amity.co/api/v3/users', {
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
        params: {
          keyword: userId,
          limit: 1,
          options: {
            limit: 1,
          }
        },
      })
  },
  getMentor(mentorUserId: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.get(`/mentors/mentor`, {
      params: {
        mentorUserId: mentorUserId,
      },
    });
  },
  getMentors(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.get(`/mentors`);
  },
  getIncomingMentorshipRequests(
    mentorUserId: string
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.get(`/mentors/incomingMentorshipRequests`, {
      params: {
        mentorUserId: mentorUserId,
      },
    });
  },
  getOutgoingMentorshipRequests(
    requestorUserId: string
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.get(`/mentors/outgoingMentorshipRequests`, {
      params: {
        requestorUserId: requestorUserId
      }
    });
  },
  add(body: MentorInterface): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.post(`/mentors/add`, body);
  },
  applyMentorship(
    requestorUserId: string,
    requestorEmail: string,
    mentorUserId: string,
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.post(`/mentors/applyMentorship`, {
      requestorUserId: requestorUserId,
      requestorEmail: requestorEmail,
      mentorUserId: mentorUserId
    });
  },
  acceptMentorship(
    requestorUserId: string,
    mentorUserId: string
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.post(`/mentors/acceptMentorship`, {
      requestorUserId: requestorUserId,
      mentorUserId: mentorUserId,
    });
  },
  ignoreMentorship(
    requestorUserId: string,
    mentorUserId: string
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.post(`/mentors/ignoreMentorship`, {
      requestorUserId: requestorUserId,
      mentorUserId: mentorUserId,
    });
  },
};

export default MentorsServices;
