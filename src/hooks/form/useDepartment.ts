// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'


// ** Actions Imports
import {
    addDepartmenteAction,
    deleteDepartmentAction,
    fetchAllDepartmentsAction,
    fetchDeletedDepartmentsAction,
    fetchOneDepartmentAction,
    getUsersByDepartmentIdAction,
    restoreDepartmentAction,
    updateDepartmentAction
} from 'src/store/apps/department'


import { departmentSchema } from '../../schema'
import { useEffect, useMemo } from 'react'
import { IDepartment } from 'src/types/department'



export const useDepartment = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.department)

    const form = useForm({
        mode: 'onChange',
        resolver: yupResolver(departmentSchema.add)
    })



    useEffect(() => {
        serviceId && dispatch(fetchOneDepartmentAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (serviceId && store?.department?._id) {
            form.setValue('title', store?.department?.title)
        }
    }, [serviceId, store?.department])

    const getDepartments = async () => {
        dispatch(fetchAllDepartmentsAction())
    }


    const getDepartmentById = async (id: string) => {
        dispatch(fetchOneDepartmentAction(id))
    }

    const getUsersByDepartmentId = async (id: string) => {
        dispatch(getUsersByDepartmentIdAction(id))
    }

    const addDepartment = async (data: IDepartment) => {
        dispatch(addDepartmenteAction({ ...data }))
            .then(() => {
                try {
                    dispatch(fetchAllDepartmentsAction())
                } catch (error) {
                    console.log('============Department API_ERROR===============');
                }
            })
    }

    const updateDepartment = async (id:string, data: IDepartment) => {
        dispatch(updateDepartmentAction({ id, data }))
            .then(() => {
                try {
                    dispatch(fetchAllDepartmentsAction())
                } catch (error) {
                    console.log('============Department API_ERROR===============');
                }
            })
    }





    const deleteDepartment = async (id: string) => {
        dispatch(deleteDepartmentAction(id))
            .then(({ payload }: any) => {
                try {
                    dispatch(fetchAllDepartmentsAction())
                } catch (error) {
                    console.log('============Department API_ERROR===============');
                }
            })
    }

    const getDeletedDepartments = async () => {
        dispatch(fetchDeletedDepartmentsAction())
    }

    const restoreDepartment = async (data: string[]) => {
        dispatch(restoreDepartmentAction(data))
            .then(() => {
                try {
                    dispatch(fetchDeletedDepartmentsAction())
                } catch (error) {
                    console.log('============Department API_ERROR===============');
                }
            })
    }


    return {
        form, store,
        getDepartments, getDepartmentById,
        addDepartment, updateDepartment, 
        deleteDepartment, getUsersByDepartmentId,
        getDeletedDepartments,
        restoreDepartment
    }
}
