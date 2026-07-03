import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'

const B2BDropdownAddModal = ({ show, onHide, label, name, isLoading = false, disable = false, handleChange, handleSubmit }) => {

    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
            className="rounded-5"
        >
            <Row className="p-0 m-0">
                <Col className="p-0 m-0">
                    <Heading label={`Add New ${label}`} variant="heading3" customClasses="graphik-semibold" />
                </Col>
            </Row>
            <Row className="p-0 m-0 mb-5">
                <div className="my-2 m-0 p-0">
                    <div className="f18 graphik-reg my-1">{label} Name</div>
                    <input className={Styles.RegularInput} type="text" name={name} onChange={handleChange} />
                </div>
            </Row>
            <Row className="p-0 m-0">
                <Col className={`${Styles.ActionButtonWrapper} p-0 m-0`}>
                    <Button
                        label="Cancel"
                        onClick={() => onHide()}
                        variant="filled"
                        color="secondary"
                    />
                    <Button
                    disable={disable}
                        label="Add"
                        onClick={() => handleSubmit()}
                        isLoading={isLoading}
                        variant="filled"
                        color="primary"

                    />

                </Col>
            </Row>
        </Modal>
    )
}

export default B2BDropdownAddModal