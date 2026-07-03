import { useEffect, useMemo } from "react";

// ** Third Party Imports
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "../../store";

// ** Actions Imports
import {
    FetchTaskById,
    FetchNotCompletedTasksCount,
    TaskAllFetchAction,
    TaskAllFetchActionUser
} from "../../store/apps/Taskapi";

import { surveySchema } from "../../schema";
import { Pagination } from "src/types/api";

const defaultValues = {
    name: "",
};

export const useTask = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.Task);
    const form = useForm({
        defaultValues,
        mode: "onChange",
        resolver: yupResolver(surveySchema.add),
    });

    const getAllTasks = async (pagination: Pagination) => {
        return await dispatch(TaskAllFetchAction(pagination));
    };

    const getAllUsersTasks = async (pagination: Pagination) => {
        return await dispatch(TaskAllFetchActionUser(pagination));
    };

    const getTaskById = async (id: string) => {
        return await dispatch(FetchTaskById(id));
    };

    const getNotCompletedTasksCount = async () => {
        return await dispatch(FetchNotCompletedTasksCount());
    };
 
    return {
        form,
        store,
        getAllTasks,
        getAllUsersTasks,
        getTaskById
        ,
        getNotCompletedTasksCount
       
    };
};
