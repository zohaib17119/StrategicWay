import { useState } from 'react'
import { Col, Modal, Row } from 'react-bootstrap'
import Styles from './styles.module.scss'

import Heading from 'src/components/common/Heading'
import SearchAndSelectUserInput from '../SearchAndSelectUserInput';
interface IAddRecipientModal {
    show: boolean
    setShow: (param: boolean) => void
}


const AddRecipientModal = ({ show, setShow }: IAddRecipientModal) => {


    const [selectedUsers, setSelectedUsers] = useState([])

    return (
        <Modal
            show={show}
            onHide={() => setShow(false)}
            dialogClassName={`${Styles.width_1000}`}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            contentClassName={`${Styles.modalContent}`}
        >
            <Modal.Body>
                <Row className='align-items-center px-3'>
                    <Col md={7}>
                        <div className={Styles.chatSearch}>
                            <Heading label='Select Recipient' />
                        </div>
                    </Col>
                    <Col md={5}>
                        <div className={Styles.chatSearch}>
                            <SearchAndSelectUserInput
                                searchField="firstName , lastName"
                                resultArray={selectedUsers}
                                setResultArray={setSelectedUsers}
                                endPoint="/user/user-profile/search"
                            />
                        </div>
                    </Col>
                </Row>
                <Row>

                    <Col className={`${Styles.AddRecipient} mt-4`}>
                        {selectedUsers?.length ? selectedUsers.map((ele, i) => {
                            return <h4 key={i}>
                                {ele?.firstName}
                            </h4>
                        }) : <h4>No Result Found</h4>}

                    </Col>
                </Row>

            </Modal.Body>

        </Modal>
    )
}

export default AddRecipientModal;