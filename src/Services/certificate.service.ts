/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from "axios";
import { ServerlessSharedLearning } from "./httpServerless.service";

const CertificateServices = {
  // ADMIN SITE
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get("/certificate/admin/certifications");
  },

  // ADMIN SITE
  sendCertificate(id: string, data: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.put(`/certificate/admin/send-certificate/${id}`, data);
  },

  // USER SITE
  userCertificateGetAll(): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get("/certificate/user/certifications");
  },

  userCertificateGetById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/certificate/user/certifications/${id}`);
  },

  getTestById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/certificate/test/${id}`);
  },

  addQuizAnswer(data: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/certificate/quiz-answer", data);
  },
};

export default CertificateServices;
