import { useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useDispatch } from "react-redux";
import { useAuth } from "src/hooks/useAuth";
import { toast } from "react-toastify";
import { createBusinessGoalAction } from "src/store/apps/global";
import Button from 'src/components/common/Button'

const CreateNewGoalModal = ({facing = 'EMPLOYEE', show, onHide }) => {
    const dispatch = useDispatch();
  const { user } = useAuth();
    const [formFields, setFormFields]: any = useState({});
    const [loading, setLoading] = useState(false)
    
    const handleChange = (e) => {
        setFormFields({ ...formFields, [e.target.name]: e.target.value });
    }

    const handleClose = () => {
        setFormFields({});
        setLoading(false); 
        onHide(false);
    }

    const handleSubmit = async () => {
        try {
            if (!formFields?.title) return toast.error("Enter Goal Name");
            if (!formFields?.description) return toast.error("Enter Goal Description");
            setLoading(true)
            // @ts-ignore
            await dispatch(createBusinessGoalAction({ ...formFields, type: "ORGANIZATION", 
                module : "Other",
                facing : facing,
                function: "Other", industry: user?.business?.industry }, dispatch)).unwrap();
            setFormFields({});
            toast.success("Goal Created Successfully");
            onHide(true);
            setLoading(false)
        } catch (error) {
            setLoading(false)
            toast.error("Something went wrong");
        }

    }
    return (
        <Modal
            show={show}
            onHide={handleClose}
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
                    <Heading label={`Add A Goal`} variant="heading3" customClasses="graphik-semibold" />
                </Col>
            </Row>
            <Row className="p-0 m-0">
                <div className="my-2 m-0 p-0">
                    <div className="f18 graphik-reg my-1">Goal Name</div>
                    <input className={Styles.RegularInput} type="text" name={"title"} onChange={handleChange} />
                </div>
            </Row>
            <Row className="p-0 m-0 mb-5">
                <div className="my-2 m-0 p-0">
                    <div className="f18 graphik-reg my-1">Goal Description</div>
                    <input className={Styles.RegularInput} type="text" name={"description"} onChange={handleChange} />
                </div>
            </Row>
            <Row className="p-0 m-0">
                <Col className={`${Styles.ActionButtonWrapper} p-0 m-0`}>
                    <Button
                        label="Cancel"
                        onClick={handleClose}
                        variant="filled"
                        color="secondary"
                        disable={loading}
                    />
                    <Button
                        label="Save"
                        onClick={() => handleSubmit()}
                        variant="filled"
                        color="primary"
                        isLoading={loading}
                        disable={loading}
                    />

                </Col>
            </Row>
        </Modal>
    )
}

export default CreateNewGoalModal