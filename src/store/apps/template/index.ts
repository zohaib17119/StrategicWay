/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";



// ** Types Imports
import {
  ITemplate,
  ITemplateCategory,
  ITemplateResponse,
  ITemplateCategoryResponse,
} from "../../../types/template";
import TemplateServices from "../../../Services/template.service";

interface InitialState {
  templates: ITemplate[];
  templateCategories: ITemplateCategory[];
  categorizedTemplates: Array<{templateCategory: string; templates: ITemplate[]}>;
  selectedTemplate: ITemplate | null;
  selectedCategory: ITemplateCategory | null;
  templatesByCategory: { [categoryId: string]: ITemplate[] };
  total: number;
  categoryTotal: number;
  status: "pending" | "error" | "success" | "idle";
  categoryStatus: "pending" | "error" | "success" | "idle";
  templateModalOpen: boolean;
}

const initialState: InitialState = {
  templates: [],
  templateCategories: [],
  categorizedTemplates: [],
  selectedTemplate: null,
  selectedCategory: null,
  templatesByCategory: {},
  total: 0,
  categoryTotal: 0,
  status: "idle",
  categoryStatus: "idle",
  templateModalOpen: false,
};

// ** Fetch All Templates
export const fetchAllTemplates = createAsyncThunk(
  "templates/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await TemplateServices.getAllTemplates();
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to fetch templates";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ** Fetch Template by ID
export const fetchTemplateById = createAsyncThunk(
  "templates/fetchById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await TemplateServices.getTemplateById(id);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to fetch template";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ** Fetch All Template Categories
export const fetchAllTemplateCategories = createAsyncThunk(
  "templates/fetchAllCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await TemplateServices.getAllTemplateCategories();
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to fetch template categories";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ** Create Template
export const createTemplate = createAsyncThunk(
  "templates/create",
  async (templateData: any, { rejectWithValue, dispatch }) => {
    try {
      const response = await TemplateServices.createTemplate(templateData);
      toast.success("Template created successfully");
      dispatch(fetchAllTemplates());
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to create template";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ** Update Template
export const updateTemplate = createAsyncThunk(
  "templates/update",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue, dispatch }) => {
    try {
      const response = await TemplateServices.updateTemplate(id, data);
      toast.success("Template updated successfully");
      dispatch(fetchAllTemplates());
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to update template";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ** Delete Template
export const deleteTemplate = createAsyncThunk(
  "templates/delete",
  async (id: string, { rejectWithValue, dispatch }) => {
    try {
      const response = await TemplateServices.deleteTemplate(id);
      toast.success("Template deleted successfully");
      dispatch(fetchAllTemplates());
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to delete template";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ** Create Template Category
export const createTemplateCategory = createAsyncThunk(
  "templates/createCategory",
  async (categoryData: any, { rejectWithValue, dispatch }) => {
    try {
      const response = await TemplateServices.createTemplateCategory(categoryData);
      toast.success("Template category created successfully");
      dispatch(fetchAllTemplateCategories());
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Failed to create template category";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const templatesSlice = createSlice({
  name: "templates",
  initialState,
  reducers: {
    setSelectedTemplate: (state, action) => {
      state.selectedTemplate = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setTemplateModalOpen: (state, action) => {
      state.templateModalOpen = action.payload;
    },
    clearSelectedTemplate: (state) => {
      state.selectedTemplate = null;
    },
    groupTemplatesByCategory: (state) => {
      const grouped: { [categoryId: string]: ITemplate[] } = {};
      state.templates.forEach((template) => {
        // Handle templateCategory as either object with _id or string
        const categoryId = typeof template.templateCategory === 'object' 
          ? template.templateCategory._id 
          : template.templateCategory || 'uncategorized';
        
        if (!grouped[categoryId]) {
          grouped[categoryId] = [];
        }
        grouped[categoryId].push(template);
      });
      state.templatesByCategory = grouped;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Templates
      .addCase(fetchAllTemplates.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchAllTemplates.fulfilled, (state, action) => {
        state.status = "success";
        const responseData = action.payload;
        
        // API returns data.result array where each item has templateCategory and templates
        const categorizedData = responseData?.data?.result || [];
        state.total = responseData?.data?.count || 0;
        
        // Extract all templates and organize by category
        const allTemplates: ITemplate[] = [];
        const templatesByCategory: { [categoryName: string]: ITemplate[] } = {};
        
        categorizedData.forEach((categoryGroup: any) => {
          const categoryName = categoryGroup.templateCategory;
          const templates = categoryGroup.templates || [];
          
          // Add to templates by category
          templatesByCategory[categoryName] = templates;
          
          // Add all templates to flat array
          allTemplates.push(...templates);
        });
        
        state.templates = allTemplates;
        state.templatesByCategory = templatesByCategory;
        
        // Create template categories from the response
        const categories = categorizedData.map((categoryGroup: any) => ({
          _id: categoryGroup.templateCategory, // Use category name as ID for now
          name: categoryGroup.templateCategory,
        }));
        
        // Update categories if they're not already loaded
        if (state.templateCategories.length === 0) {
          state.templateCategories = categories;
        }
      })
      .addCase(fetchAllTemplates.rejected, (state) => {
        state.status = "error";
        state.templates = [];
      })
      
      // Fetch Template by ID
      .addCase(fetchTemplateById.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchTemplateById.fulfilled, (state, action) => {
        state.status = "success";
        state.selectedTemplate = action.payload?.data || null;
      })
      .addCase(fetchTemplateById.rejected, (state) => {
        state.status = "error";
        state.selectedTemplate = null;
      })
      
      // Fetch All Template Categories
      .addCase(fetchAllTemplateCategories.pending, (state) => {
        state.categoryStatus = "pending";
      })
      .addCase(fetchAllTemplateCategories.fulfilled, (state, action) => {
        state.categoryStatus = "success";
        const responseData = action.payload;
        state.templateCategories = responseData?.data?.result || [];
        state.categoryTotal = responseData?.data?.count || 0;
      })
      .addCase(fetchAllTemplateCategories.rejected, (state) => {
        state.categoryStatus = "error";
        state.templateCategories = [];
      })
      
      // Create Template
      .addCase(createTemplate.pending, (state) => {
        state.status = "pending";
      })
      .addCase(createTemplate.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(createTemplate.rejected, (state) => {
        state.status = "error";
      })
      
      // Update Template
      .addCase(updateTemplate.pending, (state) => {
        state.status = "pending";
      })
      .addCase(updateTemplate.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(updateTemplate.rejected, (state) => {
        state.status = "error";
      })
      
      // Delete Template
      .addCase(deleteTemplate.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deleteTemplate.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(deleteTemplate.rejected, (state) => {
        state.status = "error";
      })
      
      // Create Template Category
      .addCase(createTemplateCategory.pending, (state) => {
        state.categoryStatus = "pending";
      })
      .addCase(createTemplateCategory.fulfilled, (state) => {
        state.categoryStatus = "success";
      })
      .addCase(createTemplateCategory.rejected, (state) => {
        state.categoryStatus = "error";
      });
  },
});

export const {
  setSelectedTemplate,
  setSelectedCategory,
  setTemplateModalOpen,
  clearSelectedTemplate,
  groupTemplatesByCategory,
} = templatesSlice.actions;

export default templatesSlice.reducer;