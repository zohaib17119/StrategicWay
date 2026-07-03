import { useEffect, useState } from 'react';
import { Col, Row, Tab, Tabs, Table, Dropdown } from 'react-bootstrap'
import Styles from './styles.module.scss'
import { useBusiness } from 'src/hooks/form/useBusiness'
import CreateRoleModal from './CreateRoleModal'
import { useRole } from 'src/hooks/form/useRoles'
import { useFeature } from 'src/hooks/form/useFeature'
import Button from "src/components/common/Button";
import HierarchyCheckboxes from './Components/HierarchyCheckboxes'
import { useNavigate } from "react-router-dom";
import { FiLock, FiMoreHorizontal } from "react-icons/fi";
import { AiOutlineSync } from "react-icons/ai";
import SearchComponent from "src/components/SearchComponent";
import PaginationComponent from "src/components/Pagination";
import { useAuth } from "src/hooks/useAuth";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from 'src/components/common/IconButton'

const SetupRole = () => {
    const navigate = useNavigate();
    const userLimit = 10;
    const { permission, user, ThemeSettings } = useAuth();

    const { getBusinessUsersUsingRole, store: { users, total } } = useBusiness(null)
    const { store: { roles }, getRoles, updateRole } = useRole(null)
    const { store: { features }, getFeatures } = useFeature(null)

    const [selectedRole, setSelectedRole] = useState<any>(roles[0] || {})
    const [showCreateRoleModal, setShowCreateRoleModal] = useState(false)
    const [loading, setLoading] = useState(false)

    const [hierarchyChecked, setHierarchyChecked] = useState([])

    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        getRoles()
        getFeatures()
    }, [])

    useEffect(() => {
        if (roles?.length > 0) {
            setSelectedRole(roles[roles.findIndex((i: any) => i.code == 'ADMIN')])
        }
    }, [roles])



    useEffect(() => {
        setLoading(true)
        if (Object.keys(selectedRole)?.length) {
            getBusinessUsersUsingRole({ page: 1, limit: 10, query: '' }, selectedRole._id)
            setHierarchyChecked([...selectedRole?.features])
        }
    }, [selectedRole])

    let onClickOnRole = (role: any) => {
        setSelectedRole(role)
    }

    const checkCreateRolePermissionByRole = checkpermissionFunction(permission, "createNewRoles", user?.role_code);

    const updateRoleHandler = async () => {
        if ('_id' in selectedRole) {
            setLoading(true)
            if (selectedRole.code === 'ADMIN') return alert('you have no rights to edit your own permission. please contact to super admin')
            await updateRole(selectedRole._id, { features: [...hierarchyChecked] })
            await getBusinessUsersUsingRole({ page: 1, limit: 10, query: '' }, selectedRole._id)
        }
    }


    useEffect(() => {
        setLoading(true)
        if (Object.keys(selectedRole)?.length) {
            getBusinessUsersUsingRole({ page: currentPage, limit: userLimit, query: '' }, selectedRole._id)
        }
    }, [currentPage])


    const onReferesh = () => {
        if (Object.keys(selectedRole)?.length) {
            getBusinessUsersUsingRole({ page: currentPage, limit: userLimit, query: '' }, selectedRole._id)
        }
    }

    useEffect(() => {
        if (loading) {
            setLoading(false)
        }
    }, [users])

    const renderRoleItem = (role) => {
        const roleValue = role.name[0].toUpperCase() + role.name.slice(1);
        const isSelected = selectedRole && selectedRole.code === role.code;
        const textColor = isSelected ? 'black' : 'grey';
        const handleClick = () => onClickOnRole(role);

        return (
            <li key={role._id} className={`f22 my-3 cursor-pointer`} style={{ color: textColor }} onClick={handleClick}>
                {roleValue}
            </li>
        );
    };

    return (
        <div>
            <Row className='mt-md-0 mt-lg-2 pt-md-0 pt-lg-2'>
                <Col lg={3} className='mb-sm-5'>
                    <ul className={`${Styles.rolesList}`}>
                        {checkCreateRolePermissionByRole == "show" ? (
                            <li
                                className={`${Styles.createRoleBtn} f22 my-3 cursor-pointer`}
                                onClick={() => setShowCreateRoleModal(true)}
                            >
                                + Create New Role
                            </li>
                        ) : (checkCreateRolePermissionByRole == "lock" ? (
                            <li className={`${Styles.createRoleBtn} d-flex gap-3 align-items-center f22 my-3`} >
                                <span className='c-gray cursor-not-allowed'> + Create New Role </span>
                                <IconButton
                                    icon={<FiLock className="c-gray f16 mb-1" />}
                                    content="Upgrade to get access"
                                    customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                                    tooltipPlacement="top"
                                />
                            </li>
                        ) : null)
                        }
                        {roles.map((role: any) => {
                            let adminSelected = selectedRole?.code === 'ADMIN' ? 'black' : 'grey'
                            if (role.code === 'ADMIN') {
                                return <li key={role._id} className={`f22 my-3 cursor-pointer`}
                                    style={{ color: adminSelected }}
                                    onClick={() => onClickOnRole(role)}
                                >
                                    {role.name[0].toUpperCase() + role.name.slice(1)}
                                </li>
                            }
                        })}
                        {roles.filter((role: any) => role?.code !== 'ADMIN').map(renderRoleItem)}
                    </ul>
                </Col>
                <Col xxl={8} xl={9} lg={9}>
                    <div className={`${Styles.userAndPermTabMain}`}>
                        <Tabs
                            defaultActiveKey="Users"
                            id="uncontrolled-tab-example"
                            className={`${Styles.userAndPerm_tab} rolePage_tabs`}
                        >
                            <Tab eventKey="Users" title="Users">
                                <Row>
                                    <Col md={8}>
                                        {/* <Heading label="Manage Employees" variant='heading2' /> */}
                                    </Col>
                                    <Col md={4}>
                                        {/* <Heading label="Manage Employees" variant='heading2' /> */}

                                        <SearchComponent
                                            endPoint="/user/user-profile/search?showInActiveUsers=true"
                                            searchField="firstName , lastName"
                                            redirectUrl="/setting/view-user"
                                            showAvatar={true}
                                        />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={12}>
                                        <div className={`${Styles.usersBtnsAccSet} dflexCenter gap-3`}>
                                            {/* <Button icon={<FiKey />} label="Reset password" variant="transparent" color="black" size="sizeAuto" /> */}
                                            <Button icon={<AiOutlineSync />} label="Refresh" variant="transparent" color="black" size="sizeAuto" onClick={onReferesh} />
                                        </div>


                                        <div className={`w-100  `}>
                                            <div className={`${Styles.ScollableDiv} overflow-scroll`}>
                                                <Table className={`${Styles.table}`}>
                                                    <thead>
                                                        <tr>
                                                            <th>First Name</th>
                                                            <th>Last Name</th>
                                                            <th>{ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'}</th>
                                                            <th>Email</th>
                                                            <th>Role</th>
                                                            <th>{ThemeSettings?.onboarding?.departmentKey || 'Department'}</th>
                                                            <th className={Styles.action_th}></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            !loading ? users?.length ?
                                                                users?.map((user) => {
                                                                    console.log(user,"user11")
                                                                    return (
                                                                        <tr key={user._id}>
                                                                            <td className="text-capitalize"> {user.firstName} </td>
                                                                            <td className="text-capitalize"> {user.lastName} </td>
                                                                            <td className="text-capitalize"> {user.position} </td>
                                                                            <td> {user.email} </td>
                                                                            <td className="text-capitalize"> {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)} </td>
                                                                            <td className="text-capitalize"> {user?.departmentId?.title} </td>
                                                                            <td>
                                                                                <Dropdown className={`m-0 justify-content-end`} placement='auto'>
                                                                                    <Dropdown.Toggle variant="transparent" id={`dropdown-more`} className="dropdown-qambar m-0 p-0" >
                                                                                        <FiMoreHorizontal />
                                                                                    </Dropdown.Toggle>
                                                                                    <Dropdown.Menu>
                                                                                        <Dropdown.Item className="f16 c-gray" onClick={() => navigate(`/setting/view-user/${user._id}`)}>View</Dropdown.Item>
                                                                                        <Dropdown.Item className="f16 c-gray" onClick={() => navigate(`/setting/edit-user/${user._id}`)}>Edit</Dropdown.Item>
                                                                                        <Dropdown.Item className="f16 c-gray" onClick={() => navigate(`/setting/reset-password/${user._id}`)} >Reset Password</Dropdown.Item>
                                                                                    </Dropdown.Menu>
                                                                                </Dropdown>
                                                                            </td>
                                                                        </tr>
                                                                    )
                                                                })
                                                                : <tr>
                                                                    <td colSpan={6} className='text-center'>No {selectedRole?.name || "User"} Found.</td>
                                                                </tr>
                                                                : <h1 style={{ textAlign: 'center' }}>Loading...</h1>
                                                        }
                                                    </tbody>
                                                </Table>
                                            </div>
                                            {
                                                total > 0 ?
                                                    <div>
                                                        <p className="my-2 f20">{total} Users</p>
                                                    </div>
                                                    : ''
                                            }
                                            <div className="dflexCenter justify-content-center mt-2">
                                                <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total} limit={userLimit} />
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab>
                            <Tab eventKey="Permissions" title="Permissions">
                                <div className={Styles.permissionContainer}>
                                    <div className={Styles.featureListContainer}>
                                        <ul className={Styles.featureList}>
                                            {features?.length > 0 ? (
                                                <HierarchyCheckboxes allFeatures={features} setCheckList={setHierarchyChecked} checkedList={hierarchyChecked} isAdmin={selectedRole?.code === 'ADMIN' ? true : false} />) : (<h1>Features Loading...</h1>)}
                                        </ul>
                                    </div>
                                    <hr />
                                    {permission['manageUsersPermissions'] ? (
                                        <div className={Styles.saveBtnContainer}>

                                            <Button label="Save" color="secondary" onClick={updateRoleHandler} />
                                        </div>
                                    ) : null}
                                </div>
                            </Tab>

                        </Tabs>
                    </div>
                </Col>
            </Row>
            {permission['createNewRoles'] ? <CreateRoleModal show={showCreateRoleModal} setShow={(e) => setShowCreateRoleModal(e)} /> : null}
        </div>
    )
}

export default SetupRole