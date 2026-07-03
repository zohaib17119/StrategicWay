/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Redux Imports
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';

import Service from "src/Services/course.service";

// ** Types Imports
import { ICourse } from "src/types/course";
import { Redux } from "src/store";

interface InitialState {
  courses: ICourse[] | [];
  recommendedCourses: ICourse[] | [];
  course: ICourse | object;
  recentCourses: ICourse[] | [];
  relatedCourses: ICourse[] | [];
  myCourses: ICourse[] | [];
  videos: ICourse[] | [];
  fetched: object;
  total: number;
  params: object;
  selectedCourseId: string;
  status: "pending" | "error" | "success" | "idle";
  relatedCourseStatus: "pending" | "error" | "success" | "idle";
  myCourseStatus: "pending" | "error" | "success" | "idle";
  userStats: any;
  userStatsStatus: "pending" | "error" | "success" | "idle";
  // Pagination state
  relatedCoursesPage: number;
  relatedCoursesHasMore: boolean;
  myCoursesPage: number;
  myCoursesHasMore: boolean;
}

// ** Fetch
export const fetchAction = createAsyncThunk("courses/fetch", async (id: string, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getById(id);
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error) {
    dispatch(slice.actions.handleStatus("error"));
    console.log(error, "error")
  }
});

// ** Fetch User Stats
export const getUserStatsAction = createAsyncThunk("courses/getUserStats", async (_, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getUserStats();
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error) {
    dispatch(slice.actions.handleStatus("error"));
    console.log(error, "error")
    throw error;
  }
});



// ** Add
export const addAction = createAsyncThunk(
  "courses/add",
  async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.add(data);
      toast.success(response.data.message || "Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add
export const updateAction = createAsyncThunk(
  "courses/update",
  async ({ id, data }: { id: string; data: ICourse }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.update(id, data);
      dispatch(fetchAction(id));
      toast.success(response.data.message || "Updated succesfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Delete
export const deleteAction = createAsyncThunk("courses/delete", async (id: string, { getState, dispatch }: Redux) => {
  dispatch(slice.actions.handleStatus("pending"));
  try {
    const response = await Service.delete(id);
    dispatch(fetchAllAction());
    toast.success("Course deleted succesfully!");
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    toast.error(error.response.data.message || "Something went wrong!");
    dispatch(slice.actions.handleStatus("error"));
    return error.response.data;
  }
});


// // // Fetch Random Videos 
export const fetchRandomVideosAction = createAsyncThunk("course_videos/fetchAll", async (id = null, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getRandomVideos();
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    dispatch(slice.actions.handleStatus("error"));
  }
});


// Course Video

export const courseVideofetchAllAction = createAsyncThunk("courses/fetch", async (id: string, { dispatch }: Redux) => {
  try {
    const response = await Service.getCourseVideos();

    return response.data;

  } catch (error) {
    console.log(error, "error")
  }
});


export const courseVideoaddAction = createAsyncThunk(
  "courses-video/add",
  async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addCourseVideo(data);
      toast.success("Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add AI Video
export const addAIVideoAction = createAsyncThunk(
  "courses-video/add-AIvideo",
  async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addAICourseVideo(data);
      toast.success("Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);


export const courseVideoUpdateAction = createAsyncThunk(
  "courses-video/update",
  async (
    { id, data }: { id: string, data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateCourseVideos(id, data);
      dispatch(fetchAction(response.data.data.entity.courseId))
      toast.success("Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);


// COURSE VIDEO ACTIONS FOR USERS 
// ** LIKE AND DISLIKE



// ** COMMENT ADD
export const addCommentAction = createAsyncThunk(
  "course_actions/comment",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addComment(data);
      dispatch(fetchAction(getState().courses.course._id))
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);




// ** ANSWER ADD
export const addAnswerAction = createAsyncThunk(
  "course_actions/answer",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addAnswer(data);
      dispatch(fetchAction(getState().courses.course._id))
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);


// ** NOTES ADD
export const addNotesAction = createAsyncThunk(
  "course_actions/notes",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.addNotes(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);




// New Learning Apis

// ** Fetch
export const fetchAllAction = createAsyncThunk("courses/fetchAll", async (query = null, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getAll(query);
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    dispatch(slice.actions.handleStatus("error"));
  }
});
export const fetchAllRecommendedCoursesAction = createAsyncThunk("courses/fetchAllRecommendedCourses", async (query = null, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getRecommendedCourses(query);
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    dispatch(slice.actions.handleStatus("error"));
  }
});
export const CreateAiBulkCourseAction = createAsyncThunk("courses/fetchAll", async ({ id, data }: { id: string, data: any }, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.addBulkLessons(id, data);
    toast.success(response.data.message || "Added successfully!");
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    toast.error(error.response.data.message || "Something went wrong!");
    dispatch(slice.actions.handleStatus("error"));
  }
});
export const CreateCourseAction = createAsyncThunk("courses/createCourse",
  async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.createCourse(data);
      toast.success(response.data.message || "Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
export const addLessonExpressionAction = createAsyncThunk("courses/like", async (data: any, { getState, dispatch }: Redux) => {
  try {
    const response = await Service.addExpression(data);
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
})

export const addViewAction = createAsyncThunk("courses/like", async (data: any, { getState, dispatch }: Redux) => {
  try {
    const response = await Service.addView(data);
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
})

export const createNotesAction = createAsyncThunk("courses/notes", async (data: any, { getState, dispatch }: Redux) => {
  try {
    const response = await Service.addNotes(data);
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
})

export const getRecentCourseAction = createAsyncThunk("courses/recent-course", async (query = null, { dispatch }: Redux) => {
  try {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getRecentCourses(query);
    dispatch(slice.actions.handleStatus("success"));
    return response.data;
  } catch (error: any) {
    dispatch(slice.actions.handleStatus("error"));
  }
});

export const getRelatedCoursesAction = createAsyncThunk("courses/related-courses", 
  async ({ courseId, query, page = 1, append = false }: { courseId: string; query: string; page?: number; append?: boolean }, { dispatch }: Redux) => {
    try {
      dispatch(slice.actions.handleRelatedCourseStatus("pending"));
      const paginatedQuery = query.includes('?') ? `${query}&page=${page}&limit=10` : `?page=${page}&limit=10`;
      const response = await Service.getRelatedCourses(courseId, paginatedQuery);
      dispatch(slice.actions.handleRelatedCourseStatus("success"));
      return { data: response.data, append, page };
    } catch (error: any) {
      dispatch(slice.actions.handleRelatedCourseStatus("error"));
      throw error;
    }
  }
);

export const getMyCoursesAction = createAsyncThunk("courses/my-courses", 
  async ({ query = "", page = 1, append = false }: { query?: string; page?: number; append?: boolean }) => {
    try {
      const paginatedQuery = query.includes('?') ? `${query}&page=${page}&limit=10` : `?page=${page}&limit=10`;
      const response = await Service.getMyCourses(paginatedQuery);
      return { data: response.data, append, page };
    } catch (error: any) {
      throw error;
    }
  }
);

export const addProgressViewAction = createAsyncThunk("course_actions/progress_view", async (data: any, { getState, dispatch }: Redux) => {
  try {
    const response = await Service.addProgressView(data);
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
});


export const slice = createSlice({
  name: "courses",
 initialState: {
    courses: [],
    recentCourses: [],
    relatedCourses: [],
    recommendedCourses:[],
    myCourses: [],
    course: {},
    videos: [],
    fetched: {},
    total: 0,
    params: {},
    selectedCourseId: '',
    status: "idle",
    relatedCourseStatus: "idle",
    myCourseStatus: "idle",
    userStats: null,
    userStatsStatus: "idle",
    // Pagination initial state
    relatedCoursesPage: 1,
    relatedCoursesHasMore: true,
    myCoursesPage: 1,
    myCoursesHasMore: true,
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleRelatedCourseStatus: (state, action) => {
      state.relatedCourseStatus = action.payload;
    },
    handleMyCourseStatus: (state, action) => {
      state.myCourseStatus = action.payload;
    },
    handleLearning: (state, action) => {
      return { ...state, courses: action.payload };
    },
    handleCourse: (state, action) => {
      return { ...state, course: action.payload };
    },
    emptyCourse: (state) => {
      return { ...state, course: {} };
    },
    selectedCourseId: (state, action) => {
      return { ...state, selectedCourseId: action.payload };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.courses = data.items || [];
      state.total = data.total || 0;
    });
    builder.addCase(fetchAllRecommendedCoursesAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.recommendedCourses = data.items || [];
    });
    builder.addCase(getRelatedCoursesAction.fulfilled, (state, action) => {
      const { data, append, page } = action.payload;
      const items = data.data.items || [];
      
      if (append) {
        state.relatedCourses = [...state.relatedCourses, ...items];
      } else {
        state.relatedCourses = items;
      }
      
      state.relatedCoursesPage = page;
      state.relatedCoursesHasMore = items.length === 10;
    });
    builder.addCase(getMyCoursesAction.pending, (state) => {
      state.myCourseStatus = "pending";
    });
    builder.addCase(getMyCoursesAction.fulfilled, (state, action) => {
      const { data, append, page } = action.payload;
      const items = data.data.items || [];
      
      if (append) {
        state.myCourses = [...state.myCourses, ...items];
      } else {
        state.myCourses = items;
      }
      state.myCoursesPage = page;
      state.myCoursesHasMore = items.length === 10;
      state.myCourseStatus = "success"; 
    });
    builder.addCase(getMyCoursesAction.rejected, (state) => {
      state.myCourseStatus = "error";
    });
    builder.addCase(fetchRandomVideosAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.videos = data.entities || [];
      state.total = data.entities.length || 0;
    });
    builder.addCase(fetchAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.course = data
    });
    builder.addCase(getUserStatsAction.pending, (state) => {
      state.userStatsStatus = "pending";
    });
    builder.addCase(getUserStatsAction.fulfilled, (state, action) => {
      state.userStats = action.payload.data;
      state.userStatsStatus = "success";
    });
    builder.addCase(getUserStatsAction.rejected, (state) => {
      state.userStatsStatus = "error";
    });

  },
});

export const { emptyCourse, selectedCourseId } = slice.actions

export default slice.reducer;
