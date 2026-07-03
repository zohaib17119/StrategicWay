import requests from './http.service';
import { AxiosResponse } from 'axios';

const TemplateServices = {
  // Get all templates
  getAllTemplates(): Promise<AxiosResponse> {
    return requests.get('/template');
  },

  // Get template by ID
  getTemplateById(id: string): Promise<AxiosResponse> {
    return requests.get(`/template/${id}`);
  },

  // Get all template categories
  getAllTemplateCategories(): Promise<AxiosResponse> {
    return requests.get('/templatecategory');
  },

  // Get template category by ID
  getTemplateCategoryById(id: string): Promise<AxiosResponse> {
    return requests.get(`/templatecategory/${id}`);
  },

  // Create new template
  createTemplate(body: any): Promise<AxiosResponse> {
    return requests.post('/template', body);
  },

  // Update template
  updateTemplate(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/template/${id}`, body);
  },

  // Delete template
  deleteTemplate(id: string): Promise<AxiosResponse> {
    return requests.delete(`/template/${id}`);
  },

  // Create new template category
  createTemplateCategory(body: any): Promise<AxiosResponse> {
    return requests.post('/templatecategory', body);
  },

  // Update template category
  updateTemplateCategory(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/templatecategory/${id}`, body);
  },

  // Delete template category
  deleteTemplateCategory(id: string): Promise<AxiosResponse> {
    return requests.delete(`/templatecategory/${id}`);
  },
};

export default TemplateServices;