import { lazy, useEffect } from 'react'
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));;
import Heading from 'src/components/common/Heading'
import { useDepartment } from 'src/hooks/form/useDepartment'
import { useAuth } from 'src/hooks/useAuth';
import { getDepartmentSingularLabel } from 'src/utils/themeSettings';
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'


export type IDepartmentModalFor = 'create' | 'update' | 'delete'

interface IDepartmentModalBody {
    onHide: () => void
    modalFor: IDepartmentModalFor
    departmentId?: string
}

const DepartmentModalBody = ({ onHide, modalFor, departmentId }: IDepartmentModalBody) => {
    const {
        form: {
            control,
            handleSubmit,
            watch,
        },
        addDepartment,
        updateDepartment,
        deleteDepartment,
        getUsersByDepartmentId,
        store: { usersAccociated, department }
    } = useDepartment(departmentId || null);
    const { ThemeSettings } = useAuth();
    const departmentLabel = getDepartmentSingularLabel(ThemeSettings);



    useEffect(() => {
        if (!departmentId) return
        getUsersByDepartmentId(departmentId)
    }, [departmentId])


    const departmentName = watch('title');
    const onSubmit = (data) => {
        if (modalFor === 'create') {
            addDepartment(data).then(() => {
                onHide()
            })
        }
        if (modalFor === 'update') {
            if(department?.title === data?.title) return;
            updateDepartment(departmentId, data).then(() => {
                onHide()
            })
        }
        else return;
    }

    const onDelete = () => {
        if (!departmentId) return;
        deleteDepartment(departmentId).then(() => {
            onHide()
        })
    }

    return (
        <div>
            {
                modalFor === 'delete' ?
                    <div className='text-center'>
                        <div>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" className='img-fluid' />
                        </div>
                        <div className='my-3 mt-4'>
                            <Heading label='Are you Sure?' variant='heading2' />
                            <p className='my-2'>You are deleting the <b>{departmentName}</b> {departmentLabel}</p>
                            {
                                usersAccociated?.length ?
                                    <p className='my-2'>It will affect {usersAccociated?.length} {usersAccociated?.length > 1 ? 'users' : 'user'} </p>
                                    : ''
                            }
                        </div>
                        <div className='mt-4'>
                            <Button type='button' color='primary' label='Cancel' onClick={onHide} />
                            <Button type='button' color='secondary' label='Delete' onClick={onDelete} />
                        </div>
                    </div>
                    :
                    <div>
                        <Heading label={`${modalFor === 'create' ? "Add" : 'Update'} ${departmentLabel}`} />
                        <form onSubmit={handleSubmit(onSubmit)} className='mt-4'>
                            <InputField control={control} name="title" label="Name" />
                            <div className='text-right mt-4'>
                                <Button type='button' color='primary' label='Cancel' onClick={onHide} />
                                <Button type='submit' color='secondary' label='Submit' disable={departmentName?.toLowerCase() === department?.title?.toLowerCase() } />
                            </div>
                        </form>
                    </div>
            }
        </div>
    )
}

export default DepartmentModalBody
