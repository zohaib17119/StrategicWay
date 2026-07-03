import { Accordion, Col, Row, Table } from 'react-bootstrap'
import { AiOutlineCheck } from 'react-icons/ai'
import Heading from 'src/components/common/Heading'
import globalStyles from 'src/global.module.scss'
import Styles from './styles.module.scss'
import { useBusiness } from 'src/hooks/form/useBusiness'
import { BsExclamationLg } from 'react-icons/bs'
import { useAuth } from 'src/hooks/useAuth'

const EmployeeImportSummary = () => {

    const {
        store: { updatedUsersListArr, deletedUsersListArr, newAddedUsers }
    } = useBusiness(null);
    const { ThemeSettings } = useAuth();


    return (
        <>
            <div className={`${globalStyles.cardboxshadowqa} my-3`}>
                <Heading label='Summary' variant='heading3' />
                <hr />
                <div className='dflexCenter c-primary gap-2'>
                    <span className='f22'><AiOutlineCheck /></span>
                    <Heading label='Your data has no critical errors.' variant='heading4' color='primary' />
                </div>
                <p>Please review your data before you confirm.</p>
            </div>
            <div className={`${globalStyles.cardboxshadowqa} my-3`}>
                <Row className='justify-content-center'>
                    <Col xl={10} lg={12} md={12} sm={12}>
                        <Row>
                            <Col md={4}>
                                <div className={`${globalStyles.cardboxshadowqa} ${Styles.dataCardBox} text-center my-1`}>
                                    <Heading label='Users Added' variant='heading3' color='dullBlack' />
                                    <Heading label={`${newAddedUsers?.length || 0}`} variant='heading1' color='primary' />
                                </div>
                            </Col>
                            <Col md={4}>
                                <div className={`${globalStyles.cardboxshadowqa} ${Styles.dataCardBox} text-center my-1`}>
                                    <Heading label='Users Updated' variant='heading3' color='dullBlack' />
                                    <Heading label={`${updatedUsersListArr?.length || 0}`} variant='heading1' color='yellow' />
                                </div>
                            </Col>
                            <Col md={4}>
                                <div className={`${globalStyles.cardboxshadowqa} ${Styles.dataCardBox} text-center my-1`}>
                                    <Heading label='Users Deleted' variant='heading3' color='dullBlack' />
                                    <Heading label={`${deletedUsersListArr?.length || 0}`} variant='heading1' color='yellow' />
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
                <Accordion className={`mt-4 ${Styles.accordianMain}`}>
                    <Accordion.Item eventKey="1" className={Styles.acccord_Header_main}>
                        <Accordion.Header>
                            <div className={`${Styles.summaryAccordianHeader} dflexCenter w-100 justify-content-between`}>
                                <p className='dflexCenter gap-2'>
                                    <span className={`dflexCenter ${Styles.summaryStatusIcon}`}> <AiOutlineCheck /> </span>
                                    <Heading label='Users Added' variant='heading4' />
                                </p>
                                <span className={`${Styles.summaryAccordianHeader_count} c-primary mx-3`}>{newAddedUsers?.length || 0}</span>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body className={Styles.accordianBodyMain}>
                            {
                                newAddedUsers?.length ?
                                    <div className={Styles.usersListMain}>
                                        <Table>
                                            <thead>
                                                <tr>
                                                    <th>First Name</th>
                                                    <th>Last Name</th>
                                                    <th>{ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'}</th>
                                                    <th>Email</th>
                                                    <th>Role</th>
                                                    <th>{ThemeSettings?.onboarding?.departmentKey || 'Department'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    newAddedUsers?.length ?
                                                        newAddedUsers?.map((user) => {
                                                            return (
                                                                <tr key={user._id}>
                                                                    <td className="text-capitalize"> {user.firstName} </td>
                                                                    <td className="text-capitalize"> {user.lastName} </td>
                                                                    <td className="text-capitalize"> {user.position} </td>
                                                                    <td> {user.email} </td>
                                                                    <td className="text-capitalize"> {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)} </td>
                                                                    <td className="text-capitalize"> {user?.departmentId?.title} </td>
                                                                </tr>
                                                            )
                                                        })
                                                        : ''
                                                }
                                            </tbody>
                                        </Table>
                                    </div>
                                    :
                                    <p>No data to display</p>
                            }
                        </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="2" className={Styles.acccord_Header_main}>
                        <Accordion.Header>
                            <div className={`${Styles.summaryAccordianHeader} dflexCenter w-100 justify-content-between`}>
                                <p className='dflexCenter gap-2'>
                                    <span className={`dflexCenter ${Styles.summaryStatusIcon} ${Styles.summaryErrorIcon}`}> <BsExclamationLg /> </span>
                                    <Heading label='Users Updated' variant='heading4' />
                                </p>
                                <span className={`${Styles.summaryAccordianHeader_count} c-yellow mx-3`}>{updatedUsersListArr?.length || 0}</span>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body className={Styles.accordianBodyMain}>
                            {
                                updatedUsersListArr?.length ?
                                    <div className={Styles.usersListMain}>
                                        <Table>
                                            <thead>
                                                <tr>
                                                    <th>First Name</th>
                                                    <th>Last Name</th>
                                                    <th>{ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'}</th>
                                                    <th>Email</th>
                                                    <th>Role</th>
                                                    <th>{ThemeSettings?.onboarding?.departmentKey || 'Department'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    updatedUsersListArr?.length ?
                                                        updatedUsersListArr?.map((user) => {
                                                            return (
                                                                <tr key={user._id}>
                                                                    <td className="text-capitalize"> {user.firstName} </td>
                                                                    <td className="text-capitalize"> {user.lastName} </td>
                                                                    <td className="text-capitalize"> {user.position} </td>
                                                                    <td> {user.email} </td>
                                                                    <td className="text-capitalize"> {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)} </td>
                                                                    <td className="text-capitalize"> {user?.departmentId?.title} </td>
                                                                </tr>
                                                            )
                                                        })
                                                        : ''
                                                }
                                            </tbody>
                                        </Table>
                                    </div>
                                    :
                                    <p>No data to display</p>
                            }
                        </Accordion.Body>
                    </Accordion.Item>


                    <Accordion.Item eventKey="3" className={Styles.acccord_Header_main}>
                        <Accordion.Header>
                            <div className={`${Styles.summaryAccordianHeader} dflexCenter w-100 justify-content-between`}>
                                <p className='dflexCenter gap-2'>
                                    <span className={`dflexCenter ${Styles.summaryStatusIcon} ${Styles.summaryErrorIcon}`}> <BsExclamationLg /> </span>
                                    <Heading label='Users Deleted' variant='heading4' />
                                </p>
                                <span className={`${Styles.summaryAccordianHeader_count} c-yellow mx-3`}>{deletedUsersListArr?.length || 0}</span>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body className={Styles.accordianBodyMain}>
                            {
                                deletedUsersListArr?.length ?
                                    <div className={Styles.usersListMain}>
                                        <Table>
                                            <thead>
                                                <tr>
                                                    <th>First Name</th>
                                                    <th>Last Name</th>
                                                    <th>{ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'}</th>
                                                    <th>Email</th>
                                                    <th>Role</th>
                                                    <th>{ThemeSettings?.onboarding?.departmentKey || 'Department'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    deletedUsersListArr?.length ?
                                                        deletedUsersListArr?.map((user) => {
                                                            return (
                                                                <tr key={user._id}>
                                                                    <td className="text-capitalize"> {user.firstName} </td>
                                                                    <td className="text-capitalize"> {user.lastName} </td>
                                                                    <td className="text-capitalize"> {user.position} </td>
                                                                    <td> {user.email} </td>
                                                                    <td className="text-capitalize"> {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)} </td>
                                                                    <td className="text-capitalize"> {user?.departmentId?.title} </td>
                                                                </tr>
                                                            )
                                                        })
                                                        : ''
                                                }
                                            </tbody>
                                        </Table>
                                    </div>
                                    :
                                    <p>No data to display</p>
                            }
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </div>
        </>
    )
}

export default EmployeeImportSummary