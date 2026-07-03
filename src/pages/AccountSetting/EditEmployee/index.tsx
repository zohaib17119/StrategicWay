import { lazy, useEffect, useState } from 'react'

import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading'
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"))
import { Col, Row } from 'react-bootstrap'
import Button from "src/components/common/Button";
import { useProfile } from 'src/hooks/form/useProfile'
import { useNavigate, useParams } from 'react-router-dom'
const InputWithPen = lazy(() => import("src/components/common/Form/InputWithPen"))
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"))
import { useDepartment } from 'src/hooks/form/useDepartment'
import { useRole } from 'src/hooks/form/useRoles'
import { Ethnicity_Codes_Array, jobLevel_Enums_Array } from 'src/enums/user'
import { toast } from 'react-toastify'
import SelectCustom from 'src/components/common/Form/SelectCustom'
import UserListSelect from 'src/components/UserListSelect'
import { useAuth } from 'src/hooks/useAuth'
const SkeletonLoading = lazy(() => import("src/components/SkeletonLoading"))
const UserListLoader = lazy(() => import("src/components/SkeltonLoaders/UserListLoader"))

const EditEmployee = () => {
    const {
        editEmployee_form: {
            control,
            handleSubmit
        },
        getUserById,
        updateUserByAdmin,
        store: { profile, status }
    } = useProfile(null, 'editEmployee');

    const { permission, user, ThemeSettings } = useAuth();

    const { getRoles, store: { roles } } = useRole(null)
    const { getDepartments, addDepartment, store: { departments } } = useDepartment(null)
    const navigate = useNavigate();

    const { id } = useParams();

    const jobTitleKey = ThemeSettings?.onboarding?.jobTitleKey || 'Job Title';
    const departmentKey = ThemeSettings?.onboarding?.departmentKey || 'Department';
    const isSupervisorRequired = ThemeSettings?.onboarding?.isSupervisorRequired;
    const showEmployeeFields =
        ThemeSettings?.themeSetting?.showEmployeeFields ??
        ThemeSettings?.onboarding?.showEmployeeFields ??
        true;

    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const [selectedEthnicity, setSelectedEthnicity] = useState(null);

    const [JobLevel, setJobLevel] = useState(null);
    const [selectedSupervisor, setSelectedSupervisor] = useState([])
    const toTitleCase = (value?: string) =>
        value
            ? value
                .toLowerCase()
                .split(' ')
                .filter(Boolean)
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')
            : '';

    const formattedDepartments = (departments || []).map((department: any) => ({
        ...department,
        title: toTitleCase(department?.title)
    }));

    const isOwnProfile = user?._id === id;

    useEffect(() => {
        if (!id) return
        getUserById(id)
        getRoles()
        getDepartments()
    }, [id])


    useEffect(() => {
        if (profile?.roleId) {
            const roleId = typeof profile?.roleId === 'string' ? profile?.roleId : profile?.roleId?._id
            const rolee = roles?.find((item: any) => item?._id === roleId)
            setSelectedRole(rolee || profile?.roleId)
        }
        if (profile?.departmentId) {
            const departmentId = typeof profile?.departmentId === 'string' ? profile?.departmentId : profile?.departmentId?._id
            const dept = departments?.find((item: any) => item?._id === departmentId)
            const departmentObj = dept || profile?.departmentId
            setSelectedDepartment({
                ...departmentObj,
                title: toTitleCase(departmentObj?.title),
                label: toTitleCase(departmentObj?.title),
                value: departmentObj?._id
            })
        }
        if (profile?.ethnicity) {
            const ethnicutyObj = Ethnicity_Codes_Array.find((item) => item._id == profile?.ethnicity)
            setSelectedEthnicity(ethnicutyObj)
        }
        if (profile?.jobLevel) {
            setJobLevel({
                _id: profile?.jobLevel,
                title: profile?.jobLevel
            })
        }
        if (profile?.supervisorId?._id) {
            setSelectedSupervisor([profile?.supervisorId])
        }
    }, [profile, roles, departments])

    const onSubmit = (data) => {
        if (!id) return
        delete data.email
        delete data.employeeId
        if (!selectedRole?._id) return toast.error("Select Role")
        if (!selectedDepartment?.value) return toast.error(`Select ${departmentKey}`)
        if (isSupervisorRequired && !selectedSupervisor.length) return toast.error('Select Supervisor')

        data.roleId = selectedRole?._id
        data.departmentId = selectedDepartment?.value
        if (selectedEthnicity?._id) {
            data.ethnicity = selectedEthnicity?._id
        }
        if (JobLevel?._id) {
            data.jobLevel = JobLevel?._id
        }
        if (isSupervisorRequired && selectedSupervisor.length) {
            data.supervisorId = selectedSupervisor[0]._id
        }
        updateUserByAdmin(id, data)
    };


    const departmentOnChange = (selectedOption) => {
        setSelectedDepartment(selectedOption);
    };


    const onSaveOption = (option: string) => {
        const data = { title: option };
        addDepartment(data);
    };

    return (
        <Row>
            <Col md={9}>
                <Heading label='Edit User' variant='heading2' />
                <div className={`${Styles.editEmployeeMain} dflexCenter align-items-start gap-2 mt-4`}>
                    <SkeletonLoading
                        loaded={status === "pending" ? false : true}
                        loader={<UserListLoader />}
                    >
                        <div className={Styles.employeeProfileImg}>
                            <RenderAvatar
                                backgroundColor='primary'
                                name={`${profile?.firstName} ${profile?.lastName}`}
                                varaint='round'
                                size='medium'
                            />
                        </div>
                        <div className={Styles.employeeDetails}>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <Heading label={`${profile?.firstName} ${profile?.lastName}`} variant='heading1' customClasses='text-capitalize' />
                                {/* <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Employee ID</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='employeeId' disabled={true} /> </Col>
                                </Row> */}
                                {
                                    isSupervisorRequired ?
                                        <Row className={`${Styles.fieldRow}`}>
                                            <Col md={6}> <p className='c-gray f20'>Supervisor *</p> </Col>
                                            <Col md={6}>
                                                <UserListSelect
                                                    selectedUsers={selectedSupervisor}
                                                    setSelectedUsers={setSelectedSupervisor}
                                                    multiple={false}
                                                    varaint="squared"
                                                />
                                            </Col>
                                        </Row>
                                        : null
                                }

                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>{jobTitleKey} *</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='position' /> </Col>
                                </Row>
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Email *</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='email' disabled={true} /> </Col>
                                </Row>
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Phone Number *</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='phoneNumber' /> </Col>
                                </Row>
                                {
                                    showEmployeeFields && (
                                        <>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Tenure</p> </Col>
                                                <Col md={6}> <InputWithPen control={control} name='tenure' /> </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Salary</p> </Col>
                                                <Col md={6}> <InputWithPen control={control} type='number' name='salary' /> </Col>
                                            </Row>
                                        </>
                                    )
                                }
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20' >Role *</p> </Col>
                                    <Col md={6}>
                                        {
                                            roles?.length ?
                                                <SelectOne
                                                    value={selectedRole}
                                                    // @ts-ignore // have to fix
                                                    options={roles}
                                                    disabled={isOwnProfile}
                                                    onChange={(e) => setSelectedRole(e)}
                                                    placeholder={"Select Role"}
                                                    variant='squared'
                                                />
                                                : ''
                                        }
                                    </Col>

                                    {/* <Col md={6}> <p style={{ opacity: '.7' }}>{typeof profile?.roleId !== 'string' ? profile?.roleId?.code : profile?.roleId}</p> </Col> */}
                                </Row>
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>{departmentKey} *</p> </Col>
                                    <Col md={6}>
                                        <SelectCustom
                                            value={selectedDepartment}
                                            options={formattedDepartments}
                                            onChange={(e: any) => departmentOnChange(e)}
                                            saveOption={(e: any) => onSaveOption(e)}
                                            variant="squared"
                                            placeholder={`Select ${departmentKey}`}
                                            addable={true}
                                            customClass="addJobSelectField roleLikeSelect"
                                            departToggleIcon={true}
                                        />
                                    </Col>
                                </Row>
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Ethnicity</p> </Col>
                                    <Col md={6}>
                                        {
                                            Ethnicity_Codes_Array?.length ?
                                                <SelectOne
                                                    value={selectedEthnicity}
                                                    options={Ethnicity_Codes_Array}
                                                    onChange={(e) => setSelectedEthnicity(e)}
                                                    placeholder="Select Ethnicity"
                                                    variant='squared'
                                                    customClasses="SelectEthnicity_rim"
                                                />
                                                : ''
                                        }
                                    </Col>
                                </Row>
                                {/* <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Person Of Color</p> </Col>
                                    <Col md={6}>
                                        {
                                            PersonOfColor_Array?.length ?
                                                <SelectOne
                                                    value={PersonOfColor}
                                                    options={PersonOfColor_Array}
                                                    onChange={(e) => setPersonOfColor(e)}
                                                    placeholder="Select Person Of Color"
                                                />
                                                : ''
                                        }
                                    </Col>
                                </Row> */}
                                {
                                    showEmployeeFields && (
                                        <Row className={`${Styles.fieldRow}`}>
                                            <Col md={6}> <p className='c-gray f20'>Hire Date</p> </Col>
                                            <Col md={6}>
                                                <InputWithPen
                                                    control={control}
                                                    disabled={isOwnProfile}
                                                    type='date'
                                                    name='hireDate'
                                                />
                                            </Col>
                                        </Row>
                                    )
                                }


                                {
                                    permission['userPerformanceReviewEdit'] && showEmployeeFields ?
                                        <>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Job Level</p> </Col>
                                                <Col md={6}>
                                                    {
                                                        jobLevel_Enums_Array?.length ?
                                                            <SelectOne
                                                                value={JobLevel}
                                                                options={jobLevel_Enums_Array}
                                                                onChange={(e) => setJobLevel(e)}
                                                                placeholder="Select Job Level"
                                                                variant='squared'
                                                            />
                                                            : ''
                                                    }
                                                </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Satisfaction Level</p> </Col>
                                                <Col md={6}>
                                                    <InputWithPen
                                                        control={control}
                                                        type='number'
                                                        disabled={isOwnProfile}
                                                        name='satisfactionLevel'
                                                        placeholder="Enter Satisfaction Level here.."
                                                        step=".01"
                                                    />
                                                </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Performance Level</p> </Col>
                                                <Col md={6}>
                                                    <InputWithPen
                                                        control={control}
                                                        disabled={isOwnProfile}
                                                        type='number'
                                                        name='performanceLevel'
                                                        placeholder="Enter Performance Level here.."
                                                        step=".01"
                                                    />
                                                </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>eNPS Rating</p> </Col>
                                                <Col md={6}>
                                                    <InputWithPen
                                                        disabled={isOwnProfile}
                                                        control={control}
                                                        type='number'
                                                        name='enpsRating'
                                                        placeholder="Enter eNPS Rating here.."
                                                        step=".01"
                                                    />
                                                </Col>
                                            </Row>
                                        </>
                                        :
                                        ''
                                }
                                <Row className='mt-4'>
                                    <Col md={12}>
                                        <div className='dflexCenter justify-content-end gap-4'>
                                            <Button
                                                label='Cancel' type='button' color='black' variant='outlined'
                                                onClick={() => navigate('/setting/manage-users')}
                                            />
                                            <Button
                                                label='Save Changes' type='submit' color='secondary'
                                                isLoading={status === 'pending' ? true : false}
                                            />
                                        </div>
                                    </Col>
                                </Row>
                            </form>
                        </div>
                    </SkeletonLoading>
                </div>
            </Col>
        </Row>
    )
}

export default EditEmployee
