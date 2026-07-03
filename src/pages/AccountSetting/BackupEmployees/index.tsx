import { lazy, useEffect, useState } from "react";
import { Row, Col, Table } from "react-bootstrap";
import Heading from 'src/components/common/Heading';
import { useBusiness } from "src/hooks/form/useBusiness";
import Styles from '../ManageEmployees/styles.module.scss'
import Button from 'src/components/common/Button'
import { MdSettingsBackupRestore } from "react-icons/md";
import SkeletonLoading from "src/components/SkeletonLoading";
import UserListLoader from "src/components/SkeltonLoaders/UserListLoader";
import PaginationComponent from "src/components/Pagination";
import { useAuth } from "src/hooks/useAuth";
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));
const BackupUsersModalBody = lazy(() => import("./BackupUsersModalBody"));

const BackupEmployees = () => {
  const { getDeletedBusinessUsers, store: { deletedUsers, status, total } } = useBusiness(null)
  const { ThemeSettings } = useAuth();
  const [selectedUsers, setSelectedUsers] = useState([])
  const [showBackupModal, setShowBackupModal] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const userLimit = 10

  const jobTitleKey = ThemeSettings?.onboarding?.jobTitleKey || 'Job Title';
  const departmentKey = ThemeSettings?.onboarding?.departmentKey || 'Department';

  const handleChecked = (e, user) => {
    if (e.target.checked) {
      setSelectedUsers([...selectedUsers, user])
    } else {
      const newUsers = selectedUsers.filter((selUser) => selUser !== user)
      setSelectedUsers([...newUsers])
    }
  }

  useEffect(() => {
    getDeletedBusinessUsers({ page: currentPage, limit: userLimit})
  }, [currentPage])

  const handleRestore = () => {
    if (!selectedUsers.length) return;
    setShowBackupModal(true)
  }
  
  const afterUsersBackup = () => {
    setShowBackupModal(false)
    setCurrentPage(1)
  }

  return (
    <>
      <Row>
        <Col md={12}>
          <Heading label="Backup Users" variant='heading2' />
        </Col>
        <Col md={12}>
          <div className="my-2">
            <Button
              icon={<MdSettingsBackupRestore />}
              label="Restore Users"
              variant="filled"
              color="secondary"
              onClick={handleRestore}
            />
          </div>
          <SkeletonLoading
            loaded={status === "pending" ? false : true}
            loader={<UserListLoader />}
          >
            <div className="w-100 overflow-auto">
              <Table className={Styles.table}>
                <thead>
                  <tr>
                    <th className={Styles.action_th}></th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>{jobTitleKey}</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>{departmentKey}</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    deletedUsers?.length ?
                      deletedUsers?.map((user) => {
                        return (
                          <tr key={user._id}>
                            <td>
                              <input
                                type="checkbox"
                                value={user?._id}
                                name={user._id}
                                id={user._id}
                                onChange={(e) => handleChecked(e, user)}
                                className="cursor-pointer"
                              />
                            </td>
                            <td className="text-capitalize"> {user.firstName} </td>
                            <td className="text-capitalize"> {user.lastName} </td>
                            <td className="text-capitalize"> {user.position} </td>
                            <td> {user.email} </td>
                            <td className="text-capitalize"> {typeof user?.roleId !== 'string' && (user?.roleId?.name || user?.roleId?.code)} </td>
                            <td className="text-capitalize"> {user?.departmentId?.title} </td>
                          </tr>
                        )
                      })
                      :
                      <tr>
                        <td colSpan={7}>
                          <p className="p-4 text-center">No Users to backup</p>
                        </td>
                      </tr>
                  }
                </tbody>
              </Table>
            </div>
            {
              deletedUsers?.length ?
                <div className="dflexCenter justify-content-center mt-2">
                  <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total} limit={userLimit} />
                </div>
                :
                ''
            }
          </SkeletonLoading>
        </Col>
      </Row>
      <CommonModal
        show={showBackupModal}
        setShow={(e) => setShowBackupModal(e)}
        Component={<BackupUsersModalBody selectedUsers={selectedUsers} setSelectedUsers={setSelectedUsers} onCancel={() => setShowBackupModal(false)} afterBackup={afterUsersBackup} />}
        backdrop="static"
      />
    </>
  );
};

export default BackupEmployees;
