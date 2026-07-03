// ** Third Party Imports
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "../../store";

// ** Import Custom hooks

// ** Actions Imports
import {
  GoalAllFetchAction,
  GoalRecommendationFetchAction,
  GoalWithTaskFetchAction,
  DepartmentFetchAction,
  GoalAllFetchActionUser,
  CreateGoalWithTask,
  DeleteGoalAction,
  GetGoalsStats,
  GetUserGoalsStats,
  EditGoalAction,
  handleEmptyGoal,
  GoalAllForDropdownFetchAction,
  CreatePresentaionGoalWithTask,
  // deleteAction
} from "../../store/apps/Goals";

import { surveySchema } from "../../schema";
import { DateFilter, Pagination } from "src/types/api";
import { useNavigate } from "react-router-dom";
import { isSuccessResponse } from "src/constants/apiResponses";

const defaultValues = {
  name: "",
};

export const useGoals = (serviceId: string | null) => {
  // ** Hook
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate()
  const store = useSelector((state: RootState) => state.goal);
  const form = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(surveySchema.add),
  });

  const getAllGoals = async (pagination: Pagination) => {
    dispatch(GoalAllFetchAction(pagination));
  };

  const getAllGoalsForDropdown = async () => {
    dispatch(GoalAllForDropdownFetchAction({}));
  };

  const getOneGoal = async (data) => {
    dispatch(GoalWithTaskFetchAction(data));
  };

  const getGoalStats = async (date: DateFilter) => {
    dispatch(GetGoalsStats(date));
  };

  const getUserGoalStats = async (date: DateFilter) => {
    dispatch(GetUserGoalsStats(date));
  };

  const getAllDepartments = async () => {
    dispatch(DepartmentFetchAction(dispatch));
  };

  const getRecommendationsByGoal = async (id: string) => {
    dispatch(GoalRecommendationFetchAction(id));
  };

  const addPresentaionGoalWithTask = async (data: any) => {
    dispatch(CreatePresentaionGoalWithTask({ data }));
  };

  const addGoalWithTask = async (data: any, isNavigate: boolean, alert?: boolean) => {
    return dispatch(CreateGoalWithTask({ data, alert })).then(({ payload }) => {
      if (isSuccessResponse(payload) && isNavigate) {
        if (!payload?.data?._id) return
        const goalId = payload?.data?._id;
        navigate(goalId ? `/goaldetails?id=${goalId}` : "/goal");
      }
      return payload
    });
  };

  const deleteGoal = async (ids: string[]) => {
    return dispatch(DeleteGoalAction(ids))
  };

  const updateGoal = async (id: string, data: any) => {
    return dispatch(EditGoalAction({ id, data }))
  };

  const emptyGoal = () => {
    dispatch(handleEmptyGoal({}))
  };

  // USER FUNCTIONS
  const getAllGoalsUser = async (pagination: { page: number, limit: number, query: string, type?: string, startDate?: string, endDate?: string, userId?: string }) => {
    dispatch(GoalAllFetchActionUser(pagination));
  };

  return {
    form,
    store,
    addGoalWithTask,
    deleteGoal,
    getAllGoals,
    getOneGoal,
    getAllDepartments,
    getRecommendationsByGoal,
    getAllGoalsUser,
    getGoalStats,
    getUserGoalStats,
    updateGoal,
    emptyGoal,
    getAllGoalsForDropdown,
    addPresentaionGoalWithTask
  };
};
