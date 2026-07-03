/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from "./http.service";
import { ServerlessSharedLearning } from "./httpServerless.service";
import { AxiosResponse } from "axios";

const NewCourseFormServices = {
  // New Learning Apis (serverless)

  createCourse(data: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/course", data);
  },

  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/course/${id}`);
  },

  addBulkLessons(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post(`/lesson/bulk/${id}`, body);
  },
  getAll(query): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/course${query ?? ""}`);
  },
  getRecommendedCourses(query): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/course/recommended${query ?? ""}`);
  },
  getRecentCourses(query): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/course/recent${query ?? ""}`);
  },
  getRelatedCourses(courseId: string, query: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/course/related/${courseId ?? ""}${query ?? ""}`);
  },
  getMyCourses(query): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/course/my${query ?? ""}`);
  },
  addExpression(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/lessonExpression", body);
  },

  addView(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/lessonView", body);
  },

  addNotes(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/lesson/notes/add", body);
  },

  addProgressView(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/lessonProgress/complete", body);
  },

  add(data: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post("/course", data);
  },
  update(id: string, data: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.put(`/course/${id}`, data);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.delete(`/course/${id}`);
  },

  getRandomVideos(): Promise<AxiosResponse> {
    return requests.get("/course/videos");
  },


  // Course Videos
  addCourseVideo(body: any): Promise<AxiosResponse> {
    return requests.post('/coursevideo', body);
  },
  getCourseVideos(): Promise<AxiosResponse> {
    return requests.get('/coursevideo');
  },
  updateCourseVideos(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/coursevideo/${id}`, body);
  },
  // Course Videos  AI
  addAICourseVideo(body: any): Promise<AxiosResponse> {
    return requests.post('/coursevideo/publishAI', body);
  },


  // Course Videos Actions


  //COMMENT
  addComment(body: any): Promise<AxiosResponse> {
    return requests.post('/coursevideo/question', body);
  },


  // ANSWER ADD 
  addAnswer(body: any): Promise<AxiosResponse> {
    return requests.post('/coursevideo/answer', body);
  },


  // PROGRESS VIEW ADD

  getUserStats(): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get("/course/admin/user-stats");
  },

};

export default NewCourseFormServices;
