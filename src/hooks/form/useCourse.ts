/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ** Third Party Imports
import { useForm } from "react-hook-form";

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { AppDispatch } from "../../store";

// ** Import Custom hooks

// ** Utils
import { isSuccessResponse } from "src/constants/apiResponses";

// ** Actions Imports
import {
  fetchAllAction,
  fetchAction,
  addAction,
  updateAction,
  fetchRandomVideosAction,

  courseVideoaddAction,
  courseVideoUpdateAction,
  deleteAction,
  addAIVideoAction,

  addCommentAction,
  addViewAction,
  addAnswerAction,
  addNotesAction,

  addProgressViewAction,
  CreateCourseAction,
  CreateAiBulkCourseAction,
  addLessonExpressionAction,
  createNotesAction,
  getRecentCourseAction,
  getRelatedCoursesAction,
  getMyCoursesAction,
  fetchAllRecommendedCoursesAction,
  getUserStatsAction
} from "../../store/apps/courses";

const defaultValues = {
  title: "",
  description: "",
  prompt: "",
};

export const useCourse = (serviceId: string | null) => {
  // ** Hook
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: any) => state.courses);
  const form = useForm({
    defaultValues,
    mode: "onChange",
  });
  const CreateVideoCourseForm = useForm({
    mode: "onChange",
  });

  useEffect(() => {
    serviceId && dispatch(fetchAction(serviceId));
  }, [serviceId]);


  const getCourse = async (id: string) => {
    dispatch(fetchAction(id))
  };

  const getSingleCourse = async (id: string) => {
    const res: any = await dispatch(fetchAction(id));
    return res?.payload?.data;
  };

  const addCourse = async (data: any) => {
    dispatch(addAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        form.reset();
        const courseId = payload?.data?._id ?? payload?.data?.entity?.[0]?._id;
        if (courseId) navigate(`/admin/create-new-course?course_id=${courseId}&video_index=1`);
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const updateCourse = async (id: string, data: any) => {
    dispatch(updateAction({ id, data }))
  };

  const deleteCourse = async (id: string) => {
    dispatch(deleteAction(id));
  };

  // // // Fetch Random Videos 

  const getRandomVideos = async () => {
    dispatch(fetchRandomVideosAction());
  };


  // Course Video Functions

  const addCourseVideo = async (data: any) => {
    dispatch(courseVideoaddAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        form.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };


  // Course Video Functions

  const addCourseVideoByIndex = async (data: any) => {
    dispatch(addAIVideoAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        form.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const updateCourseVideo = async (id: string, data: any) => {
    dispatch(courseVideoUpdateAction({ id, data }))
  };


  //// COURSE VIDEO ACTIONS FOR USERS 
  // LIKE AND DISLIKE


  // COMMENT ADD
  const addComment = async (data: any) => {
    dispatch(addCommentAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        form.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };



  // VIEW ADD
  const addAnswer = async (data: any) => {
    dispatch(addAnswerAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        form.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };


  // NOTES ADD
  const addNotes = async (data: any) => {
    dispatch(addNotesAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        form.reset();
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };



  const CreateCourse = async (data: any) => {
    dispatch(CreateCourseAction({ ...data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        const course = payload?.data?.entity?.[0] ?? payload?.data;
        if (course?._id) {
          if (course.type === "AI") {
            navigate(`/interactive-learning-ai?id=${course._id}`);
          } else {
            navigate(`/learning-course/${course._id}`);
          }
        }
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };

  const getCourses = async (query?: any) => {
    return await dispatch(fetchAllAction(query));
  };
  const getRecommendedCourses = async (query?: any) => {
    return await dispatch(fetchAllRecommendedCoursesAction(query));
  };
  const CreateAiBulkCourse = async (id, data) => {
    return await dispatch(CreateAiBulkCourseAction({ id, data })).then(({ payload }: any) => {
      if (isSuccessResponse(payload)) {
        navigate(`/interactive-avatar?id=${id}`);
      } else {
        console.log("============API_ERROR===============");
      }
    });
  };
  const AddLessonExpression = async (data: any) => {
    return dispatch(addLessonExpressionAction({ ...data }));
  };

  const addView = async (data: any) => {
    return dispatch(addViewAction({ ...data }));
  };

  const addProgressView = async (data: any) => {
    return dispatch(addProgressViewAction({ ...data }));
  };
  const CreateNotes = async (data: any) => {
    return dispatch(createNotesAction({ ...data }));
  };
  const GetRecentCourse = async (query: any) => {
    return dispatch(getRecentCourseAction(query));
  };
  const GetRelatedCourses = async (courseId: string, filters: any, page: number = 1, append: boolean = false) => {
    const queryParams = new URLSearchParams();
    
    if (filters.sort && filters.sort !== 'best') {
      queryParams.append('sort', filters.sort);
    }
    
    if (filters.type && filters.type !== 'all') {
      queryParams.append('type', filters.type);
    }
    
    if (filters.duration) {
      queryParams.append('duration', filters.duration);
    }
    
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';
    return dispatch(getRelatedCoursesAction({ courseId, query: queryString, page, append }));
  };
  const GetMyCourses = async (query: string = "", page: number = 1, append: boolean = false) => {
    return dispatch(getMyCoursesAction({ query, page, append }));
  };
  
  const getUserStats = async () => {
    return dispatch(getUserStatsAction());
  };
  
  return {
    getCourses,
    getRecommendedCourses,
    CreateCourse,
    CreateAiBulkCourse,
    AddLessonExpression,
    addView,
    addProgressView,
    CreateNotes,
    GetRecentCourse,
    GetRelatedCourses,
    GetMyCourses,
    getUserStats,
    form,
    CreateVideoCourseForm,
    store,
    getCourse,
    addCourse,
    updateCourse,
    deleteCourse,
    getRandomVideos,

    addCourseVideo,
    updateCourseVideo,
    addCourseVideoByIndex,

    addComment,
    addAnswer,
    addNotes,
    getSingleCourse
  };
};
