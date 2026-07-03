import Styles from './styles.module.scss'
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'

import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';

//Use this component inside Common Modal 

function DeleteModalComponent({ deleteValueKey, deleteValueTitle, onSubmit, setShow, status = "idle" }) {


    return (
        <>
            <div className={Styles.deleteModalMain}>
                <div className={Styles.modalIcon}>
                    <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" />
                </div>
                <Heading label='Are you Sure?' variant='heading2' />
                {
                    deleteValueTitle ?
                        <div>
                            <p className='f16 graphik-reg'>You are deleting a {deleteValueKey} with a title of</p>
                            <p className={`f16 graphik-semibold ${Styles.moduleTitle}`}>{deleteValueTitle}</p>
                        </div>
                        : null
                }
                <p className={`f16 graphik-reg ${Styles.warning}`}>
                    All data will be deleted and cannot be undone. Do you still want to continue?
                </p>
                <Button
                    isLoading={status === "pending"}
                    disable={status === "pending"} label={`Delete ${deleteValueKey}`}
                    onClick={onSubmit}
                    variant='secondary'
                    size='large'
                />
                <Button
                    disable={status === "pending"}
                    label='Cancel'
                    onClick={() => setShow(false)}
                    variant='outlined'
                    color='black'
                    size='large'
                />
            </div>
        </>
    )
}

export default DeleteModalComponent
