
import { useEffect, useMemo } from 'react'

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks

// ** Actions Imports
import {
    fetchAllAction,
    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    fetchAllActionByBusinessId
} from '../../store/apps/roles'

import { role } from '../../schema'

const defaultValues = {
    name: '',
    features: []
}

export const useRole = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.roles)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(role.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (store.role && serviceId) {
            // @ts-ignore
            form.setValue('name', store.role.name)
        }
        else {
            form.setValue('name', '')
        }
    }, [store.role, serviceId])
    const addRole = async (data: any) => dispatch(addAction({ ...data }))
    const updateRole = async (id: string, data: any) => dispatch(updateAction({ id, data }))
    const getRoles = async () => dispatch(fetchAllAction())
    const getRolesByBusinessId = async (id) => dispatch(fetchAllActionByBusinessId(id))
    const deleteRole = async (id: string) => dispatch(deleteAction(id))
    return { form, store, addRole, updateRole, deleteRole, getRoles, getRolesByBusinessId }

}
