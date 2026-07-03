import { lazy, useEffect, useState } from 'react'
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading'
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"))
import { Col, Row } from 'react-bootstrap'
import { useProfile } from 'src/hooks/form/useProfile'
import { useParams } from 'react-router-dom'
const InputWithPen = lazy(() => import("src/components/common/Form/InputWithPen"))
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"))
import { useDepartment } from 'src/hooks/form/useDepartment'
import { useRole } from 'src/hooks/form/useRoles'
import { Ethnicity_Codes_Array, jobLevel_Enums_Array } from 'src/enums/user'
import UserListSelect from 'src/components/UserListSelect'
const SkeletonLoading = lazy(() => import("src/components/SkeletonLoading"))
const UserListLoader = lazy(() => import("src/components/SkeltonLoaders/UserListLoader"))
import { useAuth } from 'src/hooks/useAuth'

const ViewEmployee = () => {

    const {
        editEmployee_form: {
            control
        },
        getUserById,
        store: { status, profile }
    } = useProfile(null, 'editEmployee');

    const { getRoles, store: { roles } } = useRole(null)
    const { getDepartments, store: { departments } } = useDepartment(null)

    const { id } = useParams();
    const { ThemeSettings } = useAuth();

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
    const [selectedSupervisor, setSelectedSupervisor] = useState([])

    const [JobLevel, setJobLevel] = useState(null);


    useEffect(() => {
        if (!id) return
        getUserById(id)
        getRoles()
        getDepartments()
    }, [id])

    useEffect(() => {
        if (profile?.roleId) {
            const rolee = roles?.find((item: any) => item?._id === profile?.roleId)
            setSelectedRole({ ...profile?.roleId, ...rolee })
        }
        if (profile?.departmentId) {
            const dept = departments?.find((item: any) => item?._id === profile?.departmentId)
            setSelectedDepartment({
                ...profile?.departmentId,
                label: dept?.title,
                value: dept?._id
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
    }, [profile])

    return (
        <Row>
            <Col md={8}>
                <Heading label='User Details' variant='heading2' />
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
                            <form>
                                <Heading label={`${profile?.firstName} ${profile?.lastName}`} variant='heading1' customClasses='text-capitalize' />
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>{jobTitleKey}</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='position' disabled={true} placeholder='N/A' /> </Col>
                                </Row>

                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Email</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='email' disabled={true} placeholder='N/A' /> </Col>
                                </Row>
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Phone Number</p> </Col>
                                    <Col md={6}> <InputWithPen control={control} name='phoneNumber' disabled={true} placeholder='N/A' /> </Col>
                                </Row>
                                {
                                    showEmployeeFields && (
                                        <>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Tenure</p> </Col>
                                                <Col md={6}> <InputWithPen control={control} name='tenure' disabled={true} placeholder='N/A' /> </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Salary</p> </Col>
                                                <Col md={6}> <InputWithPen control={control} name='salary' disabled={true} placeholder='N/A' /> </Col>
                                            </Row>
                                        </>
                                    )
                                }
                                {
                                    isSupervisorRequired ?
                                        <Row className={`${Styles.fieldRow}`}>
                                            <Col md={6}> <p className='c-gray f20'>Supervisor</p> </Col>
                                            <Col md={6}>
                                                <UserListSelect
                                                    selectedUsers={selectedSupervisor}
                                                    setSelectedUsers={setSelectedSupervisor}
                                                    multiple={false}
                                                    disabled={true}
                                                />
                                            </Col>
                                        </Row>
                                        :
                                        ''
                                }
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>Role</p> </Col>
                                    <Col md={6}>
                                        {
                                            roles?.length ?
                                                <SelectOne
                                                    value={selectedRole}
                                                    // @ts-ignore // have to fix
                                                    options={roles}
                                                    onChange={(e) => setSelectedRole(e)}
                                                    placeholder="N/A"
                                                    disabled={true}
                                                />
                                                : ''
                                        }
                                    </Col>
                                </Row>
                                <Row className={`${Styles.fieldRow}`}>
                                    <Col md={6}> <p className='c-gray f20'>{departmentKey}</p> </Col>
                                    <Col md={6}>
                                        {
                                            departments?.length ?
                                                <SelectOne
                                                    value={selectedDepartment}
                                                    options={departments}
                                                    onChange={(e) => setSelectedDepartment(e)}
                                                    placeholder="N/A"
                                                    disabled={true}
                                                />
                                                : ''
                                        }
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
                                                    placeholder="N/A"
                                                    disabled={true}
                                                />
                                                : ''
                                        }
                                    </Col>
                                </Row>
                                {
                                    showEmployeeFields && (
                                        <>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Satisfaction Level</p> </Col>
                                                <Col md={6}> <InputWithPen control={control} name='satisfactionLevel' disabled={true} placeholder='N/A' /> </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Performance Level</p> </Col>
                                                <Col md={6}> <InputWithPen control={control} name='performanceLevel' disabled={true} placeholder='N/A' /> </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>Hire Date</p> </Col>
                                                <Col md={6}>
                                                    <InputWithPen
                                                        control={control}
                                                        type='date'
                                                        name='hireDate'
                                                        disabled={true}
                                                    />
                                                </Col>
                                            </Row>
                                        </>
                                    )
                                }
                                {
                                    showEmployeeFields && (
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
                                                                placeholder="N/A"
                                                                disabled={true}
                                                            />
                                                            : ''
                                                    }
                                                </Col>
                                            </Row>
                                            <Row className={`${Styles.fieldRow}`}>
                                                <Col md={6}> <p className='c-gray f20'>eNPS Rating</p> </Col>
                                                <Col md={6}>
                                                    <InputWithPen
                                                        control={control}
                                                        type='number'
                                                        name='enpsRating'
                                                        placeholder="N/A"
                                                        step=".01"
                                                        disabled={true}
                                                    />
                                                </Col>
                                            </Row>
                                        </>
                                    )
                                }
                            </form>
                        </div>
                    </SkeletonLoading>
                </div>
            </Col>
        </Row>
    )
}

export default ViewEmployee
