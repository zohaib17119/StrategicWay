const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'
import Button from "src/components/common/Button";
import Heading from 'src/components/common/Heading'
import { useProfile } from 'src/hooks/form/useProfile'
import { isSuccessResponse } from 'src/constants/apiResponses'
import { IUser } from 'src/types/auth'

interface IDeleteUsersModalBody {
    selectedUsers: IUser[],
    callback: () => void
}

const DeleteUsersModalBody = ({ selectedUsers, callback }: IDeleteUsersModalBody) => {
    const { deleteUsersByAdmin, store: { status } } = useProfile(null)

    const onDelete = () => {
        if (!selectedUsers.length) return
        const selectedUsersIds = selectedUsers?.map((user) => user._id)
        deleteUsersByAdmin([...selectedUsersIds]).then(({ payload }) => {
            if (isSuccessResponse(payload)) {
                callback()
            }
        })
    }

    return (
        <div className='text-center'>
            <div>
                <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" className='img-fluid' />
            </div>
            <Heading label='Are you Sure?' variant='heading2' />
            <p className='my-2'>You are deleting {selectedUsers?.length} {selectedUsers.length > 1 ? "users" : "user"}</p>
            <p className={`f16 graphik-reg my-4`}>
                Do you still want to continue?
            </p>
            <Button onClick={onDelete} label='Delete Selected' color='secondary' size='large' isLoading={status === 'pending'} disable={status === 'pending'} />
            <div className='mt-4'>
                <Button label='Cancel' onClick={() => callback()} variant='transparent' color='gray' size='large' />
            </div>
        </div>
    )
}

export default DeleteUsersModalBody