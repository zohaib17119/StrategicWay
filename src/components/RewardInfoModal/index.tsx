/* eslint-disable @typescript-eslint/no-explicit-any */

import Styles from './styles.module.scss'
import Button from "../../components/common/Button";
import Heading from 'src/components/common/Heading';
import { Modal } from 'react-bootstrap';

interface IRewardInfoModal {
    show: boolean
    setShow: (param: boolean) => void
    title?: string;
}

const RewardInfoModal = (props: IRewardInfoModal) => {
    return (
        <>
            <Modal
                show={props.show}
                onHide={() => props.setShow(false)}
                dialogClassName={`${Styles.width_800}`}
                aria-labelledby="contained-modal-title-vcenter"
                contentClassName={`${Styles.modalcontent}`}
                centered
            >
                <Modal.Body>
                    <div className={Styles.infoModalMain}>
                        <Heading label='How to send points' variant='heading2' />
                        <h3>For Sending Rewards:</h3>
                        <ol>
                            <li>Open your account</li>
                            <li>Click on the "Rewards" tab</li>
                            <li>Click on the "Send Points" button</li>
                            <li>Enter the number of points you want to send</li>
                            <li>Enter the receiver's email address</li>
                            <li>Click on the "Send" button</li>
                            <li>A confirmation message will be sent to the receiver</li>
                            <li>Click on the "Okay" button to close the modal</li>

                        </ol>
                        <Button label="Okay" onClick={() => props.setShow(false)} color='primary' />
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default RewardInfoModal;
