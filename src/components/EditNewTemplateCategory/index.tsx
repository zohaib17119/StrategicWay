import { Col, Modal, Row } from 'react-bootstrap'
import Styles from './styles.module.scss';
import Heading from 'src/components/common/Heading'
import Button from '../common/Button';
import InputField from '../common/Form/InputField';
import { Control, FieldValues } from 'react-hook-form'; // did for fixes, bilal bhai


interface ICreateNewTemplateCategory {
    show: boolean
    setShow: (param: boolean) => void
    onSubmit?: (data: { name: string }) => void
    control: Control<FieldValues, any>
    handleSubmit: any
}

const EditNewTemplateCategory = ({ show, setShow, onSubmit, control, handleSubmit }: ICreateNewTemplateCategory) => {
    
    const CloseModal = () => {
        setShow(false);
    };

    return (
        <Modal
            show={show}
            onHide={() => setShow(false)}
            dialogClassName={`${Styles.width_1100}`}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            contentClassName={`${Styles.modalContent}`}
        >
            <Modal.Body>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Row className='px-3'>
                        <Col>
                            <Heading label='Edit Category' />
                            <InputField
                                control={control}
                                name="name"
                                placeholder='Edit'
                                varaint="borderBottom"
                            />
                        </Col>
                        <Col md={12} className={`text-right mt-4 ${Styles.createTempBtn}`}>
                            <Button type='submit' label="Save" variant="secondary" />
                        </Col>
                    </Row>
                </form>
                <Col className={Styles.CancelBtn}>
                    <Button label="Cancel" variant="transparent"  onClick={CloseModal}/>
                </Col>

            </Modal.Body>

        </Modal>
    )
}

export default EditNewTemplateCategory;