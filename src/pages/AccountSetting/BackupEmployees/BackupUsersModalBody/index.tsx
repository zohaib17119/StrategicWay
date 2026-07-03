import { FcDataBackup } from 'react-icons/fc'
import Button from "src/components/common/Button";
import Heading from 'src/components/common/Heading'
import { useBusiness } from 'src/hooks/form/useBusiness'
import { useProfile } from 'src/hooks/form/useProfile'
import { isSuccessResponse } from 'src/constants/apiResponses'
import { IUser } from 'src/types/auth'

interface IBackupUsersModalBody {
    selectedUsers: IUser[]
    setSelectedUsers: any
    onCancel: () => void
    afterBackup: () => void
}
const BackupUsersModalBody = ({ selectedUsers, setSelectedUsers, onCancel, afterBackup }: IBackupUsersModalBody) => {

    const { backupUsersByAdmin, store: { status } } = useProfile(null)
    const { getDeletedBusinessUsers } = useBusiness(null)

    const onRestore = () => {
        const usersIds = selectedUsers?.map((user) => user?._id)
        backupUsersByAdmin(usersIds).then(({ payload }) => {
            if (isSuccessResponse(payload)) {
                setSelectedUsers([])
                getDeletedBusinessUsers({ page: 1, limit: 10 })
                afterBackup()
            }
        })
    }

    return (
        <div className='text-center'>
            <p className='c-primary f90'>
                <FcDataBackup />
            </p>
            <Heading label='Are you Sure?' variant='heading2' />
            <p className='my-2'>You are restoring {selectedUsers.length}  {selectedUsers.length > 1 ? "users" : "user"}</p>
            <div className='mt-4 text-right'>
                <Button label='Cancel' onClick={() => onCancel()} variant='transparent' color='gray' />
                <Button
                    onClick={onRestore}
                    label='Restore Selected'
                    color='secondary'
                    isLoading={status === 'pending'}
                    disable={status === 'pending'}
                />
            </div>
        </div>
    )
}

export default BackupUsersModalBody