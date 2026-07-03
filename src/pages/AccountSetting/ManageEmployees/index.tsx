import { lazy, useEffect, useState } from "react";
import { useBusiness } from "src/hooks/form/useBusiness";
import { useNavigate } from "react-router-dom";
import { Row, Col, Table, Dropdown } from "react-bootstrap";
import { FiUserPlus, FiKey, FiMoreHorizontal, FiLock, FiDownload } from "react-icons/fi";
import { AiOutlineSync } from "react-icons/ai";
import Button from 'src/components/common/Button'
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import DeleteUserOffCanvas from "./DeleteUserOffCanvas";
import { MdSettingsBackupRestore } from "react-icons/md";
import SearchComponent from "src/components/SearchComponent";
import PaginationComponent from "src/components/Pagination";
import { useDepartment } from "src/hooks/form/useDepartment";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import { useRole } from "src/hooks/form/useRoles";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import SkeletonLoading from "src/components/SkeletonLoading";
import UserListLoader from "src/components/SkeltonLoaders/UserListLoader";
import { FiEdit } from "react-icons/fi";
import EditBulkUsers from "./EditBulkUsers";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";

const ManageEmployees = () => {
  const navigate = useNavigate();
  const { getBusinessUsers, store: { users, total, status } } = useBusiness(null)
  const { getDepartments, store: { departments } } = useDepartment(null)
  const { getRoles, store: { roles } } = useRole(null)
  const { permission, user, ThemeSettings } = useAuth();
  
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [isExporting, setIsExporting] = useState(false);


  const userStatusArr = [
    {
      _id: 'null',
      title: 'All'
    },
    {
      _id: 'true',
      title: 'Active'
    },
    {
      _id: 'false',
      title: 'Not Active'
    }
  ]

  const [UserStatus, setUserStatus] = useState(userStatusArr[0]);

  const [showDeleteOffcanvas, setShowDeleteOffcanvas] = useState(false)
  const [showEditBulkUsersOffcanvas, setShowEditBulkUsersOffcanvas] = useState(false)
  const checkEditUserPermissionByRole = checkpermissionFunction(permission, "editUserDetails", user?.role_code);
  const checkResetPassUserPermissionByRole = checkpermissionFunction(permission, "resetUsersPassword", user?.role_code);

  const [currentPage, setCurrentPage] = useState(1)
  const userLimit = 10

  useEffect(() => {
    getBusinessUsers({ page: currentPage, limit: userLimit, query: `departmentId=${selectedDepartment?._id ? selectedDepartment._id : ''}&roleId=${selectedRole?._id ? selectedRole._id : ''}&isActive=${UserStatus?._id ? UserStatus._id : ''}` })
  }, [currentPage])


  const onReferesh = () => {
    getBusinessUsers({ page: 1, limit: userLimit, query: '' }).then(() => {
      setSelectedDepartment(null)
      setSelectedRole(null)
      setCurrentPage(1)
    })
  }


  const onApplyFilter = () => {
    setCurrentPage(1)
    getBusinessUsers({ page: 1, limit: userLimit, query: `departmentId=${selectedDepartment?._id ? selectedDepartment._id : ''}&roleId=${selectedRole?._id ? selectedRole._id : ''}&isActive=${UserStatus?._id ? UserStatus._id : ''}` })
  }


  const onBulkEditBtn = () => {
    if (!selectedUsers.length) return
    setShowEditBulkUsersOffcanvas(true)
  }


  const onSelectUser = (e) => {
    let isExist = selectedUsers.find((ele) => ele === e.target.value)
    if (isExist) {
      let newUsers = selectedUsers.filter((ele) => ele !== e.target.value)
      setSelectedUsers(newUsers)
    }
    else {
      let newUsers = [...selectedUsers, e.target.value]
      setSelectedUsers(newUsers)
    }
  }

  const onExportUsers = async () => {
    setIsExporting(true);
    try {
      // Fetch all users for export
      const allUsers = await getBusinessUsers({ page: 1, limit: 10000, query: '' });
      
      if (!allUsers?.length) {
        setIsExporting(false);
        return;
      }

      // Define CSV headers
      const headers = [
        'First Name',
        'Last Name',
        ThemeSettings?.onboarding?.jobTitleKey || 'Job Title',
        'Email',
        'Role',
        ThemeSettings?.onboarding?.departmentKey || 'Department',
        'Status'
      ];

      // Convert users data to CSV rows
      const csvRows = allUsers.map((user: any) => {
        const role = typeof user?.roleId !== 'string' ? (user?.roleId?.name || user?.roleId?.code || '') : '';
        const department = user?.departmentId?.title || '';
        const status = user?.isActive ? 'Active' : 'Not Active';

        return [
          user.firstName || '',
          user.lastName || '',
          user.position || '',
          user.email || '',
          role,
          department,
          status
        ].map(field => `"${String(field).replace(/"/g, '""')}"`).join(',');
      });

      // Combine headers and rows
      const csvContent = [headers.join(','), ...csvRows].join('\n');

      // Create and download the file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `users_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting users:', error);
    } finally {
      setIsExporting(false);
    }
  };


  useEffect(() => {
    getDepartments()
    getRoles()
  }, [])

  const checkPermissionForAddUser = checkpermissionFunction(permission, "addUser", user?.role_code)
  const checkPermissionForImportUsers = checkpermissionFunction(permission, "importUsers", user?.role_code)
  const checkPermissionForExportUsers = checkpermissionFunction(permission, "exportUsers", user?.role_code)
  const checkPermissionForDeleteUsers = checkpermissionFunction(permission, "deleteUsers", user?.role_code)
  const checkPermissionForEditUserDetails = checkpermissionFunction(permission, "editUserDetails", user?.role_code)
  const checkPermissionForResetPasswordForUser = checkpermissionFunction(permission, "resetUsersPassword", user?.role_code)

  return (
    <>
      <Row>
        <Col md={8}>
          <div className="d-flex align-items-center gap-4">
            <Heading label="Manage Users" variant='heading3' />
            {
              total > 0 && users?.length && status !== "pending" ?
                <div className="pl-5 pt-1">
                  <p className="f16 ml-5 graphik-reg"> <span className="c-primary">{total}</span> Users</p>
                </div>
                : ''
            }
          </div>
        </Col>
        <Col md={4}>
          {/* <Heading label="Manage Employees" variant='heading2' /> */}

          <SearchComponent
            endPoint="/user/user-profile/search?showInActiveUsers=true"
            searchField={`firstName , lastName`}
            redirectUrl="/setting/view-user"
            showAvatar={true}
          />
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <div className={`${Styles.usersBtnsAccSet} dflexCenter gap-3`}>
            {
              checkPermissionForAddUser === 'show' ? (
                <Button
                  icon={<FiUserPlus />}
                  label="Add User"
                  variant="transparent"
                  color="black"
                  size="sizeAuto"
                  onClick={() => {
                    navigate("/setting/add-user");
                  }}
                />
              ) : checkPermissionForAddUser === 'lock' ? (
                <div id="cursor-not-allowed">
                  <Button
                    icon={<FiUserPlus />}
                    label="Add User"
                    variant="transparent"
                    color="black"
                    size="sizeAuto"
                    disable
                  />
                  <IconButton
                    icon={<FaLock className="mb-3 user-offline-opacity2 f12 c-gray" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                    tooltipPlacement="top"
                  />
                </div>
              ) : null
            }

            {
              checkPermissionForImportUsers === 'show' ? (
                <Button
                  icon={<FiUserPlus />}
                  label="Import Users"
                  variant="transparent"
                  color="black"
                  size="sizeAuto"
                  onClick={() => {
                    navigate("/setting/manage-business?step=2");
                  }}
                />
              ) : checkPermissionForImportUsers === 'lock' ? (
                <div id="cursor-not-allowed">
                  <Button
                    icon={<FiUserPlus />}
                    label="Import Users"
                    variant="transparent"
                    color="black"
                    size="sizeAuto"
                    disable
                  />
                  <IconButton
                    icon={<FaLock className="mb-3 user-offline-opacity2 f12 c-gray" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                    tooltipPlacement="top"
                  />
                </div>
              ) : null
            }

            {
              checkPermissionForExportUsers === 'show' ? (
                <Button
                  icon={<FiDownload />}
                  label={isExporting ? "Exporting..." : "Export Users"}
                  variant="transparent"
                  color="black"
                  size="sizeAuto"
                  onClick={onExportUsers}
                  disable={isExporting}
                  isLoading={isExporting}
                />
              ) : checkPermissionForExportUsers === 'lock' ? (
                <div id="cursor-not-allowed">
                  <Button
                    icon={<FiDownload />}
                    label="Export Users"
                    variant="transparent"
                    color="black"
                    size="sizeAuto"
                    disable
                  />
                  <IconButton
                    icon={<FaLock className="mb-3 f12 user-offline-opacity2 c-gray" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                    tooltipPlacement="top"
                  />
                </div>
              ) : null
            }


            {
              checkPermissionForDeleteUsers === 'show' ? (
                <Button
                  icon={"X"}
                  label="Delete Users"
                  variant="transparent"
                  color="black"
                  size="sizeAuto"
                  onClick={() => setShowDeleteOffcanvas(true)}
                />
              ) : checkPermissionForDeleteUsers === 'lock' ? (
                <div id="cursor-not-allowed">
                  <Button
                    icon={"X"}
                    label="Delete Users"
                    variant="transparent"
                    color="black"
                    size="sizeAuto"
                    disable
                  />
                  <IconButton
                    icon={<FaLock className="mb-3 f12 user-offline-opacity2 c-gray" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                    tooltipPlacement="top"
                  />
                </div>
              ) : null
            }

            {
              checkPermissionForEditUserDetails === 'show' ? (
                <Button
                  icon={<MdSettingsBackupRestore />}
                  label="Backup Users"
                  variant="transparent"
                  color="black"
                  size="sizeAuto"
                  onClick={() => navigate("/setting/backup-users")}
                />
              ) : checkPermissionForEditUserDetails === 'lock' ? (
                <div id="cursor-not-allowed">
                  <Button
                    icon={<MdSettingsBackupRestore />}
                    label="Backup Users"
                    variant="transparent"
                    color="black"
                    size="sizeAuto"
                    disable
                  />
                  <IconButton
                    icon={<FaLock className="mb-3 f12 user-offline-opacity2 c-gray" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                    tooltipPlacement="top"
                  />
                </div>
              ) : null
            }

            {
              checkPermissionForResetPasswordForUser === 'show' ? (
                <Button
                  icon={<FiKey />}
                  label="Reset Password"
                  variant="transparent"
                  color="black"
                  size="sizeAuto"
                  onClick={() => {
                    if (selectedUsers.length === 0) return;
                    navigate('/setting/bulk-reset-password', { state: { userIds: selectedUsers } });
                  }}
                  disable={selectedUsers.length === 0}
                />
              ) : checkPermissionForResetPasswordForUser === 'lock' ? (
                <div id="cursor-not-allowed">
                  <Button
                    icon={<FiKey />}
                    label="Reset Password"
                    variant="transparent"
                    color="black"
                    size="sizeAuto"
                    disable
                  />
                  <IconButton
                    icon={<FaLock className="mb-3 user-offline-opacity2 f12 c-gray" />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                    tooltipPlacement="top"
                  />
                </div>
              ) : null
            }



            <Button icon={<AiOutlineSync />} label="Refresh" variant="transparent" color="black" size="sizeAuto" onClick={onReferesh} />

          </div>

          <div className="my-4">
            <Row className="align-items-end">
              {
                departments?.length ?
                  <Col md={3}>
                    <SelectOne
                      value={selectedDepartment}
                      options={departments}
                      onChange={(e) => setSelectedDepartment(e)}
                      variant="squared"
                      label={`Select ${ThemeSettings?.onboarding?.departmentKey || 'Department'}`}
                      placeholder={`Select ${ThemeSettings?.onboarding?.departmentKey || 'Department'}`}
                      customClasses="SelectDepartmentRoleRim"
                    />
                  </Col>
                  : ''
              }

              {
                roles?.length ?
                  <Col md={3}>
                    <SelectOne
                      value={selectedRole}
                      // @ts-ignore ts erorrs in useRole
                      options={roles}
                      onChange={(e) => setSelectedRole(e)}
                      variant="squared"
                      label="Select Role"
                      placeholder="Select Role"
                      customClasses="SelectDepartmentRoleRim"
                    />
                  </Col>
                  : ''
              }
              {
                <Col md={3}>
                  <SelectOne
                    value={UserStatus}
                    options={userStatusArr}
                    onChange={(e) => setUserStatus(e)}
                    variant="squared"
                    label="Select Status"
                    placeholder="Select Status"
                  />
                </Col>
              }
              {
                roles?.length || departments?.length ?
                  <Col md={3}>
                    <Button label="Apply Filter" variant="filled" color="secondary" onClick={onApplyFilter} />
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
                    <th style={{ minWidth: '0px', padding: '0' }}>
                      <td className="c-primary" onClick={onBulkEditBtn}>
                        <FiEdit />
                      </td>
                    </th>
                    {/* <th>Employee ID</th> */}
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>{ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'}</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>{ThemeSettings?.onboarding?.departmentKey || 'Department'}</th>
                    <th>Status</th>
                    <th className={Styles.action_th}></th>
                  </tr>
                </thead>
                <tbody>
                  {
                    users?.length ?
                      users?.map((user) => {
                        return (
                          <tr key={user._id}>
                            <td> <input type="checkbox" value={user?._id} onClick={(e) => onSelectUser(e)} /> </td>
                            {/* <td className="text-capitalize"> {user?.employeeId} </td> */}
                            <td className="text-capitalize"> {user.firstName} </td>
                            <td className="text-capitalize"> {user.lastName} </td>
                            <td className="text-capitalize"> {user.position} </td>
                            <td> {user.email} </td>
                            <td className="text-capitalize"> {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)} </td>
                            <td className="text-capitalize"> {user?.departmentId?.title} </td>
                            <td className="text-capitalize">
                              {user?.isActive ?
                                <span className="c-primary">Active</span>
                                :
                                <span className="c-secondary">Not Active</span>
                              }
                            </td>
                            <td>
                              <Dropdown className={`m-0 justify-content-end`} placement='auto'>
                                <Dropdown.Toggle variant="transparent" id={`dropdown-more`} className="dropdown-qambar m-0 p-0" >
                                  <FiMoreHorizontal />
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  <Dropdown.Item className="f16 c-gray" onClick={() => navigate(`/setting/view-user/${user._id}`)}>View</Dropdown.Item>
                                  {checkEditUserPermissionByRole == "show" ? (
                                    <Dropdown.Item className="f16 c-gray" onClick={() => navigate(`/setting/edit-user/${user._id}`)}>Edit</Dropdown.Item>
                                  ) : (checkEditUserPermissionByRole == "lock" ? (
                                    <Dropdown.Item className="cursor-not-allowed f16 c-gray d-flex  gap-2">
                                      <p className="c-gray"> Edit </p>
                                      <IconButton
                                        icon={<FiLock className="c-gray user-offline-opacity2 f14" />}
                                        content="Upgrade to get access"
                                        customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                                        tooltipPlacement="top"
                                        className="calenderLockBtn"
                                      />
                                    </Dropdown.Item>
                                  ) : null)}
                                  {checkResetPassUserPermissionByRole == "show" ? (
                                    <Dropdown.Item className="f16 c-gray" onClick={() => navigate(`/setting/reset-password/${user._id}`)}>Reset Password</Dropdown.Item>
                                  ) : (checkResetPassUserPermissionByRole == "lock" ? (
                                    <Dropdown.Item className="cursor-not-allowed f16 c-gray d-flex  gap-2">
                                      <p className="c-gray"> Reset Password </p>
                                      <IconButton
                                        icon={<FiLock className="c-gray user-offline-opacity2 f14" />}
                                        content="Upgrade to get access"
                                        customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                                        tooltipPlacement="top"
                                        className="calenderLockBtn"
                                      />
                                    </Dropdown.Item>
                                  ) : null)}
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        )
                      })
                      :
                      <tr>
                        <td colSpan={8} className="text-center p-4">No Data found</td>
                      </tr>
                  }
                </tbody>
              </Table>
            </div>
            {
              users?.length ?
                <div className="dflexCenter justify-content-center mt-2">
                  <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total - 1} limit={userLimit} />
                </div>
                :
                ''
            }
          </SkeletonLoading>
        </Col>
      </Row>
      <DeleteUserOffCanvas show={showDeleteOffcanvas} setShow={(e) => setShowDeleteOffcanvas(e)} setTableCurPage={setCurrentPage} />
      <EditBulkUsers show={showEditBulkUsersOffcanvas} setShow={(e) => setShowEditBulkUsersOffcanvas(e)} selectedUsers={selectedUsers} callbackonEdit={onReferesh} />
    </>
  );
};

export default ManageEmployees;
