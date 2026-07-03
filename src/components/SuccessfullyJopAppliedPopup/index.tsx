/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from './styles.module.scss'
import Button from '../common/Button';
const archiveImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/archiveModalIcon.png'
import Heading from 'src/components/common/Heading';
import { Modal } from 'react-bootstrap';

interface ISuccessfullyJopAppliedPopup {
    show: boolean
    setShow: (param: boolean) => void
    title?: string;
}

const SuccessfullyJopAppliedPopup = (props: ISuccessfullyJopAppliedPopup) => {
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
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    <div className={Styles.successModalMain}>
                        <div className={Styles.modalIcon}>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={archiveImg} alt="success Icon" />
                        </div>
                        <Heading label='Thank you for submitting your application' variant='heading3' />
                        <p className='f16 graphik-reg'>We will be in touch with you soon</p>

                        <Button label="OK" onClick={() => props.setShow(false)} color='primary' size='large' />
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default SuccessfullyJopAppliedPopup;
