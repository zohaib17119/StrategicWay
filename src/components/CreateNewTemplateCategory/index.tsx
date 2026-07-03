import { Col, Modal, Row } from 'react-bootstrap'
import Styles from './styles.module.scss';
import Heading from 'src/components/common/Heading'
import Button from '../common/Button';
import InputField from '../common/Form/InputField';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

interface ICreateNewTemplateCategory {
    show: boolean
    setShow: (param: boolean) => void
    onSubmit?: (data: { name: string }) => void
    data?: any
}
const CreateNewTemplateCategory = ({ show, setShow, onSubmit, data }: ICreateNewTemplateCategory) => {
    const { control, handleSubmit, setValue } = useForm({
        mode: "onChange"
    });
    useEffect(() => {
        setValue('name', data?.name)
    }, [data])
  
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
                            <Heading label={data?._id ? 'Rename Category' : 'Create Category'} />
                            <InputField
                                control={control}
                                name="name"
                                placeholder={data?._id ? data?.name : 'Enter New Category'}
                                varaint="borderBottom"
                                defaultValue={data?.name}
                            />
                        </Col>
                        <Col md={12} className={`text-right mt-4 ${Styles.createTempBtn}`}>
                            <Button type='submit' label={data?._id ? "Rename" : 'Create'} variant="primary" />
                            <Button label="Close" type='button' onClick={() => setShow(false)} variant="secondary" />
                        </Col>
                    </Row>
                </form>
            </Modal.Body>
        </Modal>
    )
}
export default CreateNewTemplateCategory;
