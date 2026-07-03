
import { useEffect } from 'react'

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from "react-router-dom"

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks

// ** Actions Imports
import {
    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    AddCourseAction,
    GetCourseAction,
    AddLikeAction,
    AddDislikeAction,
    GetAccessTokenHeygen,
    GetAssistantData,
    AddViewersAction,
    GetAssigneeDataAction,
    updateAssigneeNoteAction,
    GenerateLessons,
    GenerateScripts,
    CreateLessons,
    GetLessonsAndScriptsAction
} from '../../store/apps/learningAI'

import { LearningAISchema } from '../../schema'
import { ICreateCourse, ICourseID, IAssigneeNotes } from 'src/types/learningAI'

export const 


useLearningAI = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    const store = useSelector((state: RootState) => state.learningAI)
    const form = useForm({
        mode: 'onChange',
        resolver: yupResolver(LearningAISchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    const addLearningAI = async (data: any) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                   
                }
            })
    }

    const updateLearningAI = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                   
                }
            })
    }

    const deleteLearningAI = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                   
                }
            })
    }

    const createCourse = async (data: ICreateCourse) => {
        await dispatch(AddCourseAction(data)).then(({ payload }) => {
            if (payload.statusCode === "10000") {
                form.reset()
                navigate(`/generating-lessons-and-scripts/${payload?.data?._id}`)
            } else {
                console.log('============API_ERROR===============');
            }
        })
    };
    const generateLessons = async (data: any) => {
        await dispatch(GenerateLessons(data)).then(({ payload }) => {
            if (payload.statusCode === "10000") {
            } else {
                console.log('============API_ERROR===============');
            }
        })
    };
    const generateScripts = async (data: any) => {
        await dispatch(GenerateScripts(data)).then(({ payload }) => {
            if (payload.statusCode === "10000") {
            } else {
                console.log('============API_ERROR===============');
            }
        })
    };
    const CreateLessonsHook = async (data: any) => {
        await dispatch(CreateLessons(data)).then(({ payload }) => {
            if (payload.statusCode === "10000") {
                navigate(`/interactive-avatar?id=${data?.courseId}`)
            } else {
                console.log('============API_ERROR===============');
            }
        })
    };
    const addLike = async (data: ICourseID) => {
        await dispatch(AddLikeAction(data))
    };
    const addDisLike = async (data: ICourseID) => {
        await dispatch(AddDislikeAction(data))
    };
    
    const getAlCourse = async (data: ICourseID) => {
        await dispatch(GetCourseAction(data))
    };
    const GetAssigneeDataHook = async (data: ICourseID) => {
        await dispatch(GetAssigneeDataAction(data))
    };
    const GetAccessTokenHeygenHook = async () => {
        await dispatch(GetAccessTokenHeygen(null))
    };
    const GetAssistantDataHook = async () => {
        await dispatch(GetAssistantData(null))
    };
    const addViewers = async (data: ICourseID) => {
        await dispatch(AddViewersAction(data))
    };
    const GetLessonsAndScriptsHook = async (data: ICourseID) => {
        await dispatch(GetLessonsAndScriptsAction(data))
    };

    
    const updateAssigneeNoteHook = async (data: IAssigneeNotes) => {
        await dispatch(updateAssigneeNoteAction(data))
    };

    return { form, store, addLearningAI, updateLearningAI, deleteLearningAI, createCourse, getAlCourse, addLike, addDisLike, addViewers, GetAccessTokenHeygenHook, GetAssistantDataHook, GetAssigneeDataHook, updateAssigneeNoteHook, generateLessons, generateScripts, CreateLessonsHook, GetLessonsAndScriptsHook }

}
