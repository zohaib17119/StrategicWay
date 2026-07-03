// Template types based on API responses

export interface ITemplate {
  _id: string;
  title: string;
  description: string;
  content: string;
  templateCategory: ITemplateCategory | string;
  businessid?: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ITemplateCategory {
  _id: string;
  name: string;
  businessid?: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ITemplateResponse {
  statusCode: string;
  message: string;
  data: {
    result: ITemplate[];
    count: number;
  };
}

export interface ITemplateCategoryResponse {
  statusCode: string;
  message: string;
  data: {
    result: ITemplateCategory[];
    count: number;
  };
}

export interface ITemplateModalProps {
  show: boolean;
  setShow: (show: boolean) => void;
  onTemplateSelect: (template: ITemplate) => void;
}