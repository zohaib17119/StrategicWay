/* eslint-disable @typescript-eslint/no-explicit-any */
import { IAssigneeNotes, ICourseID, ICreateCourse } from 'src/types/learningAI';
import { ServerlessSharedLearningAi } from './httpServerless.service';
import axios, { AxiosResponse } from 'axios';
import { getVapiPrivateKey } from 'src/config/env';

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get('/posts');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post('/learning-ai', body);
  },
  updateAssigneeNote(data: IAssigneeNotes): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post(`/learning-ai/${data.assigneeId}/update-assignee-notes`, { notes: JSON.stringify({ content: data.notes }) });
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.put(`/learning-ai/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.delete(`/learning-ai/${id}`);
  },
  addCourse(body: ICreateCourse): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post(`/learning-ai/add-new-course`, body);
  },
  createLessons(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post(`/learning-ai/${body.courseId}/create-lessons`, {
      lessons: body.lessons
    });
  },
  getLessonsAndScripts(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${body.courseId}/get-lessons-and-scripts`);
  },
  generateLessons(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post(`/learning-ai/generate-lessons`, {
      moduleTitle: body.moduleTitle,
      courseDescription: body.courseDescription,
      prompt: body.prompt
    });
  },
  generateScripts(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post(`/learning-ai/generate-scripts`, {
      courseTitle: body.moduleTitle,
      courseDescription: body.courseDescription,
      lessonTitle: body.lessonTitle,
      lessonDescription: body.lessonDescription,
      lessonContent: body.lessonContent
    });
  },
  generateLessonsAndScripts(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.post(`/learning-ai/${body.courseId}/generate-lessons-and-scripts`, {
      moduleTitle: body.moduleTitle,
      courseDescription: body.courseDescription
    });
  },
  getCourse(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/get-learning-ai-course`);
  },
  getAssigneeData(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/get-learning-ai-course-assignee`);
  },
  addLike(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/like`);
  },
  addDislike(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/dislike`);
  },
  getLike(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/get-like`);
  },
  getDislike(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/get-dislike`);
  },
  addViewers(params: ICourseID): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/learning-ai/${params.courseId}/add-new-view`);
  },
  getAccessTokenHeygen(): Promise<AxiosResponse> {
    return ServerlessSharedLearningAi.get(`/heygen/fetchAccesToken`);
  },
  getAssistantData(): Promise<AxiosResponse> {
    return axios.get('https://api.vapi.ai/assistant/6b484165-b4f8-4a2d-b28b-35f955f801a9', {
      headers: {
        'Authorization': `Bearer ${getVapiPrivateKey()}`
      }
    })
  },
};

export default Services;
