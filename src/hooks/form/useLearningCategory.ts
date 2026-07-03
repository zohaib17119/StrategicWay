// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Actions Imports
import {
    fetchAllAction,
    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    fetchAllWithCourseAction,
    fetchAllWithSuperAdminAction,
} from '../../store/apps/learningcategory'

export const useLearningCategory = () => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.learningcategory)

    const getLearningCategory = async () => {
        dispatch(fetchAllAction())
    }

    const getLearningAndSuperAdminCategory = async () => {
        dispatch(fetchAllWithSuperAdminAction())
    }

    const getLearningCategoryWithCourses = async () => {
        dispatch(fetchAllWithCourseAction())
    }

    const getLearningCategoryById = async (id: string) => {
        dispatch(fetchAction(id))
    }

    const addLearningCategory = async (data: { name: string }) => {
        return dispatch(addAction({ ...data }))
    }

    const updateLearningCategory = async (id: string, data: { name: string }) => {
        return dispatch(updateAction({ id, data }))
    }

    const deleteLearningCategory = async (id: string) => {
        return dispatch(deleteAction(id))
    }

    return {
        store,
        addLearningCategory,
        updateLearningCategory,
        deleteLearningCategory,
        getLearningCategory,
        getLearningCategoryById,
        getLearningCategoryWithCourses,
        getLearningAndSuperAdminCategory
    }

}
