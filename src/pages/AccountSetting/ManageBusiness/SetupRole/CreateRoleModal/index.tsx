import { useEffect, useState } from 'react';
import { Col, Modal, Row } from 'react-bootstrap'
import Styles from '../styles.module.scss'
import Heading from 'src/components/common/Heading'
import { useBusiness } from 'src/hooks/form/useBusiness'
import Button from "src/components/common/Button";
import { useFeature } from 'src/hooks/form/useFeature'
import HierarchyCheckboxes from '../Components/HierarchyCheckboxes'
interface ICreateRoleModal {
    show: boolean
    setShow: (param: boolean) => void
}

const CreateRoleModal = ({ show, setShow }: ICreateRoleModal) => {
    const [hierarchyChecked, setHierarchyChecked] = useState([])
    const handleClose = () => {
        setShow(false)
    }
    const {
        createNewRole,
    } = useBusiness(null)
    const { store: { features }, getFeatures } = useFeature(null)
    useEffect(() => {
        getFeatures()
    }, [])
    const [role, setRole] = useState('')
    const onSubmit = async (
    ) => {
        if (role.length > 0 && hierarchyChecked.length > 0) {
            await createNewRole({
                code: ((role.split(' ')).join('_')).toLocaleUpperCase(),
                features: [...hierarchyChecked],
                isDeleted: false,
                is_system: true,
                name: role
            })
            handleClose()
        }
    }

    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered={true}
            dialogClassName={`${Styles.CreateRoleModal_Main}`}
            contentClassName={`${Styles.CreateRoleModal_Main_Content}`}
        >
            <Modal.Body>
                <Heading label='Create New Role' variant='heading2' />
                <Row className='my-4'>
                    <Col md={6}>
                        <label className="pb-2">Give this role a name</label><br />
                        <input type="text" style={{ padding: '10px 20px', borderRadius: "8px", }} placeholder='Enter Role Name' onChange={(e) => setRole(e.target.value)} />
                        {/* <InputField control={control} name="role" label="Give this role a name"  /> */}
                    </Col>
                </Row>
                <p>Choose which features this role will have access to.</p>
                <ul className={`${Styles.featureList} mt-4`}>
                 
                    {features?.length > 0 ? <HierarchyCheckboxes allFeatures={features} setCheckList={setHierarchyChecked} checkedList={hierarchyChecked} /> : <h1>Features Loading...</h1>}
                </ul>
                <div className='text-right mt-2'>
                    <Button label='Save' color='secondary' onClick={onSubmit} />
                </div>
            </Modal.Body>
        </Modal>
    )
}

export default CreateRoleModal