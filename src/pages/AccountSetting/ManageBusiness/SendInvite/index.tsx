import { useEffect, useState, lazy } from "react";
import { Row, Col, Table } from "react-bootstrap";
import { AiOutlineSync } from "react-icons/ai";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
import Styles from "../../ManageEmployees/styles.module.scss";
import { useBusiness } from "src/hooks/form/useBusiness";
import SearchComponent from "src/components/SearchComponent";
import PaginationComponent from "src/components/Pagination";
import { useDepartment } from "src/hooks/form/useDepartment";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import { useRole } from "src/hooks/form/useRoles";



import SkeletonLoading from "src/components/SkeletonLoading";
import UserListLoader from "src/components/SkeltonLoaders/UserListLoader";
import { useProfile } from "src/hooks/form/useProfile";
import { useAuth } from "src/hooks/useAuth";
const UploadLoader = lazy(() => import("src/components/UploadLoader"));

const SendInvite = () => {
    const { getBusinessUsers, store: { users, total, status } } = useBusiness(null)
    const { getDepartments, store: { departments } } = useDepartment(null)
    const { getRoles, store: { roles } } = useRole(null)
    const { sendEmailInvitationtoUsers, store: { status: profileStatus } } = useProfile(null)
    const { ThemeSettings } = useAuth();


    const [selectedRole, setSelectedRole] = useState(null);
    const [usersList, setUsersList] = useState([])
    const [UserStatus, setUserStatus] = useState(
        {
            _id: 'notInvited',
            title: 'Not Invited'
        }
    );


    const [currentPage, setCurrentPage] = useState(1)
    const userLimit = 10

    useEffect(() => {
        getBusinessUsers({ page: currentPage, limit: userLimit, query: `userStatus=${UserStatus?._id ? UserStatus._id : ''}&roleId=${selectedRole?._id ? selectedRole._id : ''}` })
    }, [currentPage])


    const onReferesh = () => {
        getBusinessUsers({ page: 1, limit: userLimit, query: 'userStatus=notInvited' }).then(() => {
            setSelectedRole(null)
            setUserStatus({
                _id: 'notInvited',
                title: 'Not Invited'
            })
            setCurrentPage(1)
        })
    }


    const onApplyFilter = () => {
        setCurrentPage(1)
        getBusinessUsers({ page: 1, limit: userLimit, query: `userStatus=${UserStatus?._id ? UserStatus._id : ''}&roleId=${selectedRole?._id ? selectedRole._id : ''}` })
    }


    useEffect(() => {
        getDepartments()
        getRoles()
    }, [])

    useEffect(() => {
        if (!users?.length) return
        const usersWithChkKey = users?.map((user) => ({ ...user, checked: false }))
        setUsersList(usersWithChkKey)
    }, [users])


    const handleChecked = (selUser) => {
        const updatedUsers = usersList.map(user =>
            user?._id === selUser?._id ? { ...user, checked: !user.checked } : user
        );
        setUsersList(updatedUsers);
    }

    const handleCheckAll = (e) => {
        if (e.target.checked) {
            const updatedUsers = usersList.map(user => ({ ...user, checked: true }));
            setUsersList(updatedUsers)
        } else {
            const updatedUsers = usersList.map(user => ({ ...user, checked: false }));
            setUsersList(updatedUsers)
        }
    }


    const sendInvites = () => {
        const selectedUser = usersList.filter(user => user?.checked == true);
        if (selectedUser?.length) {
            const selectedIds = selectedUser?.map((user) => user?._id)
            sendEmailInvitationtoUsers(selectedIds).then(({ payload }) => {
                if (payload.statusCode == "10000") {
                    setUserStatus({
                        _id: 'invited',
                        title: 'Invited',
                    })
                    getBusinessUsers({ page: currentPage, limit: userLimit, query: `userStatus=invited&roleId=${selectedRole?._id ? selectedRole._id : ''}` })
                }
            })
        }
    }


    const UserStatusOptions = [
        {
            _id: 'all',
            title: 'All',
        },
        {
            _id: 'notInvited',
            title: 'Not Invited',
        },
        {
            _id: 'invited',
            title: 'Invited',
        }
    ]


    return (
        <>
            <Row>
                <Col md={8}>
                    <div className="d-flex align-items-center gap-4">
                        <Heading label="Invite Users" variant='heading3' />
                        {
                            total > 0 && users?.length ?
                                <div className="pl-5 pt-1">
                                    <p className="f16 ml-5 graphik-reg"> <span className="c-primary">{total}</span> Users</p>
                                </div>
                                : ''
                        }
                    </div>
                </Col>
                <Col md={4}>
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
                        <Button icon={<AiOutlineSync />} label="Refresh" variant="transparent" color="black" size="sizeAuto" onClick={onReferesh} />
                    </div>

                    <div className="my-4">
                        <Row className="align-items-end">
                            {
                                <Col className={Styles.dropdownsCol}  xl={4}>
                                    <SelectOne
                                        value={UserStatus}
                                        options={UserStatusOptions}
                                        onChange={(e) => setUserStatus(e)}
                                        variant="squared"
                                        label="Select Status"
                                        placeholder="Select Status"
                                    />
                                </Col>
                            }

                            {
                                roles?.length ?
                                    <Col  className={Styles.dropdownsCol} xl={4}>
                                        <SelectOne
                                            value={selectedRole}
                                            // @ts-ignore ts erorrs in useRole
                                            options={roles}
                                            onChange={(e) => setSelectedRole(e)}
                                            variant="squared"
                                            label="Select Role"
                                            placeholder="Select Role"
                                        />
                                    </Col>
                                    : ''
                            }
                            {
                                roles?.length || departments?.length ?
                                    <Col className={Styles.BtnsCol}  xl={4}>
                                        <div className={`dflexCenter gx-xl-4 gx-lg-2 flex-nowrap justify-content-between ${Styles.filterBtns}`}>
                                            <Button label="Apply Filter" variant="filled" color="secondary" onClick={onApplyFilter} />
                                            <Button
                                                label={UserStatus?._id === "invited" ? "Resend Invites" : "Send Invites"}
                                                variant="filled"
                                                color={UserStatus?._id === "all" ? 'grayBtn' : 'primary'}
                                                onClick={sendInvites}
                                                disable={UserStatus?._id === "all"}
                                            />
                                        </div>
                                    </Col>
                                    : ''
                            }
                        </Row>
                    </div>


                    <SkeletonLoading
                        loaded={status === "pending" ? false : true}
                        loader={<UserListLoader />}
                    >
                        <div className={`${Styles.ScollableDiv} w-100`} >
                            <Table className={`${Styles.table}`}>
                                <thead>
                                    <tr>
                                        <th style={{ minWidth: '60px' }}>
                                            <input
                                                type="checkbox"
                                                name={"select_all"}
                                                id={"select_all"}
                                                onChange={(e) => handleCheckAll(e)}
                                                className="cursor-pointer"
                                                disabled= {UserStatus?._id === "all"}
                                            />
                                        </th>
                                        <th>ID</th>
                                        <th>First Name</th>
                                        <th>Last Name</th>
                                        <th>{ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'}</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>{ThemeSettings?.onboarding?.departmentKey || 'Department'}</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        usersList?.length && users?.length ?
                                            usersList?.map((user) => {
                                                return (
                                                    <tr key={user._id}>
                                                        <td style={{ minWidth: '60px' }}>
                                                            <input
                                                                type="checkbox"
                                                                value={user?._id}
                                                                name={user._id}
                                                                id={user._id}
                                                                onChange={() => handleChecked(user)}
                                                                className="cursor-pointer"
                                                                checked={user?.checked}
                                                                disabled= {UserStatus?._id === "all"}
                                                            />
                                                        </td>
                                                        <td> {user.employeeId} </td>
                                                        <td className="text-capitalize"> {user.firstName} </td>
                                                        <td className="text-capitalize"> {user.lastName} </td>
                                                        <td className="text-capitalize"> {user.position} </td>
                                                        <td> {user.email} </td>
                                                        <td className="text-capitalize">
                                                            {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)}
                                                        </td>
                                                        <td className="text-capitalize"> {user?.departmentId?.title} </td>
                                                        <td>
                                                            {
                                                                user?.isActive ?
                                                                    <span className="c-primary">Active</span>
                                                                    :
                                                                    user?.invitationHash ?
                                                                        <span className="c-yellow">Invited</span>
                                                                        :
                                                                        <span className="c-secondary">Not Invited</span>
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                            :
                                            <tr>
                                                <td colSpan={9} className="text-center p-4">No Users Found</td>
                                            </tr>
                                    }
                                </tbody>
                            </Table>
                        </div>
                        {
                            users?.length ?
                                <div className="dflexCenter justify-content-center mt-2">
                                    <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total} limit={userLimit} />
                                </div>
                                :
                                ''
                        }
                    </SkeletonLoading>
                </Col>
            </Row>
            {
                profileStatus === 'pending' ?
                    <UploadLoader text="Sending Invites" />
                    : ''
            }
        </>
    );
};

export default SendInvite;
