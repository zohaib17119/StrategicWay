import { useEffect, useState } from 'react';
import { Offcanvas, OffcanvasHeader, OffcanvasBody, Row, Col } from 'react-bootstrap';
import Styles from '../DeleteUserOffCanvas/styles.module.scss'
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import SelectOne from 'src/components/common/Form/SelectOne';
import { useRole } from 'src/hooks/form/useRoles';
import { useConfiguration } from 'src/hooks/useConfiguration';
import { useDepartment } from 'src/hooks/form/useDepartment';
import { Ethnicity_Codes_Array, jobLevel_Enums_Array } from 'src/enums/user';
import { useProfile } from 'src/hooks/form/useProfile';
import LicensesDropdown from 'src/components/LicensesDropdown';
import { useAuth } from 'src/hooks/useAuth';

interface IEditBulkUsers {
    show: boolean
    setShow: (param: boolean) => void
    selectedUsers: string[]
    callbackonEdit: () => void
}

const EditBulkUsers = ({ show, setShow, selectedUsers, callbackonEdit }: IEditBulkUsers) => {

    const { getRoles, store: { roles } } = useRole(null)
    const { meta: jobTitles } = useConfiguration('jobTitle')
    const { getDepartments, store: { departments } } = useDepartment(null)
    const { editUsersInBulk, store: { status } } = useProfile(null)
    const { ThemeSettings } = useAuth();
    const jobTitleKey = ThemeSettings?.onboarding?.jobTitleKey || 'Job Title';
    const departmentKey = ThemeSettings?.onboarding?.departmentKey || 'Department';
    

    const [selectedJobTitle, setSelectedJobTitle] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const [selectedEthnicity, setSelectedEthnicity] = useState(null);
    const [selectedJobLevel, setSelectedJobLevel] = useState(null);
    const [selectedLicenses, setSelectedLicenses] = useState([]);


    const handleClose = () => setShow(false);


    const onSubmit = () => {
        if (!selectedUsers.length) return
        editUsersInBulk({
            usersIds: selectedUsers,
            bodyData: {
                departmentId: selectedDepartment?._id,
                ethnicity: selectedEthnicity?._id,
                jobLevel: selectedJobLevel?._id,
                position: selectedJobTitle?._id,
                roleId: selectedRole?._id,
                licenses: selectedLicenses?.length ? selectedLicenses : []
            }
        }).then(() => {
            setShow(false)
            setSelectedJobTitle(null)
            setSelectedRole(null)
            setSelectedDepartment(null)
            setSelectedEthnicity(null)
            setSelectedJobLevel(null)
            callbackonEdit()
        })
    }



    useEffect(() => {
        getRoles()
        getDepartments()
    }, []);



    return (
        <>
            <Offcanvas show={show} onHide={handleClose} placement='end' className={Styles.deleteOffcanvas_main}>
                <OffcanvasHeader>
                    <div className='w-100'>
                        <Heading label='Edit Users' variant='heading2' />
                    </div>
                </OffcanvasHeader>
                <OffcanvasBody>
                    <div className={`${Styles.usersListMain} scrollbar-none`}>
                        <Row className={`${Styles.fieldRow} my-4`}>
                            <Col md={3}> <p className='graphik-reg f20' >{jobTitleKey}</p> </Col>
                            <Col md={9}>
                                <SelectOne
                                    value={selectedJobTitle}
                                    options={jobTitles || []}
                                    onChange={(e) => setSelectedJobTitle(e)}
                                    placeholder="Mixed"
                                    variant='squared'
                                    noOptionMessage='No Option'
                                />
                            </Col>
                        </Row>
                        <Row className={`${Styles.fieldRow} my-4`}>
                            <Col md={3}> <p className='graphik-reg f20'>Role</p> </Col>
                            <Col md={9}>
                                <SelectOne
                                    value={selectedRole}
                                    // @ts-ignore // have to fix
                                    options={roles}
                                    onChange={(e) => setSelectedRole(e)}
                                    placeholder="Mixed"
                                    variant='squared'
                                />
                            </Col>
                        </Row>
                        <Row className={`${Styles.fieldRow} my-4`}>
                            <Col md={3}> <p className='graphik-reg f20'>{departmentKey}</p> </Col>
                            <Col md={9}>
                                <SelectOne
                                    value={selectedDepartment}
                                    options={departments}
                                    onChange={(e) => setSelectedDepartment(e)}
                                    placeholder="Mixed"
                                    variant='squared'
                                />
                            </Col>
                        </Row>
                        <Row className={`${Styles.fieldRow} my-4`}>
                            <Col md={3}> <p className='graphik-reg f20'>Licenses</p> </Col>
                            <Col md={9}>
                                <LicensesDropdown selectedLicenses={selectedLicenses} setSelectedLicenses={setSelectedLicenses} />
                            </Col>
                        </Row>
                        <Row className={`${Styles.fieldRow} my-4`}>
                            <Col md={3}> <p className='graphik-reg f20'>Ethnicity</p> </Col>
                            <Col md={9}>
                                <SelectOne
                                    value={selectedEthnicity}
                                    options={Ethnicity_Codes_Array}
                                    onChange={(e) => setSelectedEthnicity(e)}
                                    placeholder="Mixed"
                                    variant='squared'
                                />
                            </Col>
                        </Row>
                        <Row className={`${Styles.fieldRow} my-4`}>
                            <Col md={3}> <p className='graphik-reg f20'>Job Level</p> </Col>
                            <Col md={9}>
                                <SelectOne
                                    value={selectedJobLevel}
                                    options={jobLevel_Enums_Array}
                                    onChange={(e) => setSelectedJobLevel(e)}
                                    placeholder="Mixed"
                                    variant='squared'
                                />
                            </Col>
                        </Row>
                    </div>
                    <div className='d-flex justify-content-end gap-4'>
                        <Button label='Cancel' variant='transparent' color='gray' onClick={() => setShow(false)} disable={status === "pending"} />
                        <Button label='Save Changes' onClick={onSubmit} isLoading={status === "pending"} disable={status === "pending"} />
                    </div>
                </OffcanvasBody>
            </Offcanvas>


        </>
    )
}

export default EditBulkUsers