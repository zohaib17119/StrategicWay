/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppDispatch, useAppSelector, RootState } from "src/store";
import {
  fetchAllTemplates,
  fetchTemplateById,
  fetchAllTemplateCategories,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  createTemplateCategory,
  setSelectedTemplate,
  setSelectedCategory,
  setTemplateModalOpen,
  clearSelectedTemplate,
  groupTemplatesByCategory,
} from "src/store/apps/template";

export const useTemplate = () => {
  const dispatch = useAppDispatch();

  const {
    templates,
    templateCategories,
    selectedTemplate,
    selectedCategory,
    templatesByCategory,
    total,
    categoryTotal,
    status,
    categoryStatus,
    templateModalOpen,
  } = useAppSelector((state: RootState) => state.template);

  const getAllTemplates = () => {
    dispatch(fetchAllTemplates());
  };

  const getTemplateById = (id: string) => {
    dispatch(fetchTemplateById(id));
  };

  const getAllTemplateCategories = () => {
    dispatch(fetchAllTemplateCategories());
  };

  const addTemplate = (templateData: any) => {
    dispatch(createTemplate(templateData));
  };

  const editTemplate = (id: string, templateData: any) => {
    dispatch(updateTemplate({ id, data: templateData }));
  };

  const removeTemplate = (id: string) => {
    dispatch(deleteTemplate(id));
  };

  const addTemplateCategory = (categoryData: any) => {
    dispatch(createTemplateCategory(categoryData));
  };

  const selectTemplate = (template: any) => {
    dispatch(setSelectedTemplate(template));
  };

  const selectCategory = (category: any) => {
    dispatch(setSelectedCategory(category));
  };

  const openTemplateModal = () => {
    dispatch(setTemplateModalOpen(true));
  };

  const closeTemplateModal = () => {
    dispatch(setTemplateModalOpen(false));
  };

  const clearTemplate = () => {
    dispatch(clearSelectedTemplate());
  };

  const organizeTemplatesByCategory = () => {
    dispatch(groupTemplatesByCategory());
  };

  // Helper function to get templates by category ID
  const getTemplatesByCategory = (categoryId: string) => {
    return templatesByCategory[categoryId] || [];
  };

  // Helper function to get category name by ID
  const getCategoryName = (categoryId: string) => {
    const category = templateCategories.find(cat => cat._id === categoryId);
    return category ? category.name : 'Uncategorized';
  };

  // Get templates grouped by categories for display
  const getTemplatesGroupedByCategories = () => {
    return templateCategories.map(category => ({
      category,
      templates: getTemplatesByCategory(category._id),
    }));
  };

  return {
    // State
    templates,
    templateCategories,
    selectedTemplate,
    selectedCategory,
    templatesByCategory,
    total,
    categoryTotal,
    status,
    categoryStatus,
    templateModalOpen,

    // Actions
    getAllTemplates,
    getTemplateById,
    getAllTemplateCategories,
    addTemplate,
    editTemplate,
    removeTemplate,
    addTemplateCategory,
    selectTemplate,
    selectCategory,
    openTemplateModal,
    closeTemplateModal,
    clearTemplate,
    organizeTemplatesByCategory,

    // Helper functions
    getTemplatesByCategory,
    getCategoryName,
    getTemplatesGroupedByCategories,
  };
};