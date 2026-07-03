/* eslint-disable @typescript-eslint/no-explicit-any */

import Styles from './styles.module.scss'
import Button from "../../components/common/Button";
const archiveImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/archiveModalIcon.png'
import Heading from 'src/components/common/Heading';
import { Modal } from 'react-bootstrap';

interface ISuccessfulTransactionModal {
    show: boolean
    setShow: (param: boolean) => void
    title?: string;
}

const SuccessfulTransactionModal = (props: ISuccessfulTransactionModal) => {
    return (
        <>
            <Modal
                show={props.show}
                onHide={() => props.setShow(false)}
                dialogClassName={`${Styles.width_950}`}
                aria-labelledby="contained-modal-title-vcenter"
                contentClassName={`${Styles.modalcontent}`}
                centered
            >
                <Modal.Body>
                    <div className={Styles.successModalMain}>
                        <div className={Styles.modalIcon}>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={archiveImg} alt="success Icon" />
                        </div>
                        <Heading label='Successfully Sent!' variant='heading2' />
                        <p className='f16 graphik-reg'>You have successfully sent points.</p>

                        <Button label="Okay" onClick={() => props.setShow(false)} color='secondary' size='large' />
                        <Button label='Back' onClick={() => props.setShow(false)} variant='outlined' color='black' size='large' />
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default SuccessfulTransactionModal;
