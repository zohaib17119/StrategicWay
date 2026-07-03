import { lazy, useEffect, useState } from 'react';
import { Offcanvas, OffcanvasHeader, OffcanvasBody } from 'react-bootstrap';
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import Button from 'src/components/common/Button'
import { useBusiness } from 'src/hooks/form/useBusiness';
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));
import DeleteUsersModalBody from './DeleteUsersModalBody';
import InfiniteScroll from 'react-infinite-scroll-component';
import SearchAndSelectUserInput from 'src/components/SearchAndSelectUserInput';
import { useSearch } from 'src/hooks/form/useSearch';
import SkeletonLoading from 'src/components/SkeletonLoading';
const UserListLoader = lazy(() => import("src/components/SkeltonLoaders/UserListLoader"));

interface IDeleteUserOffCanvas {
    show: boolean
    setShow: (param: boolean) => void
    setTableCurPage: any
}

const DeleteUserOffCanvas = ({ show, setShow, setTableCurPage }: IDeleteUserOffCanvas) => {
    const { getBusinessUsersForDelete, getBusinessUsers } = useBusiness(null)
    const [selectedUsers, setSelectedUsers] = useState([])
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const [UsersList, setUsersList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [SearchInpLength, setSearchInpLength] = useState(0)

    const { store: { searchResult, status: searchStatus } } = useSearch()


    const handleClose = () => setShow(false);

    const handleChecked = (user) => {
        const userExists = selectedUsers.some((selUser) => selUser._id === user._id);
        if (userExists) {
            const newUsers = selectedUsers.filter((selUser) => selUser._id !== user._id);
            setSelectedUsers(newUsers);
        } else {
            setSelectedUsers([...selectedUsers, user]);
        }
    }


    const onDelete = () => {
        if (!selectedUsers.length) return
        setShowDeleteModal(true)
    }


    const fetchUsers = async (fetchNew = false) => {
        if (fetchNew) {
            const result = await getBusinessUsersForDelete({ page: currentPage, limit: 10, query: '' })
            setUsersList(result)
        } else {
            const result = await getBusinessUsersForDelete({ page: currentPage, limit: 10, query: '' })
            if (!result.length) return setHasMore(false)
            setUsersList([...UsersList, ...result])
            setCurrentPage(prevState => prevState + 1)
        }

    };



    useEffect(() => {
        fetchUsers()
    }, []);



    const afterDelete = async () => {
        setSelectedUsers([])
        setShowDeleteModal(false)
        handleClose()
        getBusinessUsers({ page: 1, limit: 10, query: '' })
        const result = await getBusinessUsersForDelete({ page: 1, limit: 10, query: '' })
        setUsersList(result)
        setTableCurPage(1)
    }




    return (
        <>
            <Offcanvas show={show} onHide={handleClose} placement='end' className={Styles.deleteOffcanvas_main}>
                <OffcanvasHeader>
                    <div className='w-100'>
                        <Heading label='Delete Users' variant='heading2' />
                        {/* <Search variant='search1' /> */}
                        <SearchAndSelectUserInput
                            searchField="firstName , lastName"
                            endPoint="/user/user-profile/search?showInActiveUsers=true"
                            layoutType='hideDropdown'
                            inpLengthChk={true}
                            setInpLength={(e) => setSearchInpLength(e)}
                            varaint='round'
                        />
                    </div>
                </OffcanvasHeader>
                <OffcanvasBody>
                    <div className={`${Styles.usersListMain} scrollbar-none`}>
                        <SkeletonLoading
                            loaded={searchStatus === "pending" ? false : true}
                            loader={<UserListLoader />}
                        >
                            {

                                SearchInpLength >= 2 ?
                                    <>
                                        {
                                            searchResult?.length ?
                                                searchResult?.map((SearchedUser) => {
                                                    return (
                                                        <div key={SearchedUser._id} className={`${Styles.userRow} dflexCenter my-2 gap-3`}>
                                                            <input
                                                                type="checkbox" value={SearchedUser?._id} name={SearchedUser._id} id={SearchedUser._id}
                                                                onChange={() => handleChecked(SearchedUser?.document)}
                                                                checked={selectedUsers.some((selUser) => selUser._id === SearchedUser?.document?._id)}
                                                            />
                                                            <RenderAvatar
                                                                image={SearchedUser.document?.profilePicUrl}
                                                                name={`${SearchedUser.document?.firstName} ${SearchedUser.document?.lastName}`}
                                                                varaint="round"
                                                                size="small"
                                                            />
                                                            <div className={Styles.userDetails}>
                                                                <Heading label={`${SearchedUser.document?.firstName} ${SearchedUser.document?.lastName}`} variant='heading4' customClasses='m-0 p-0' />
                                                                <p>{SearchedUser.document?.email}</p>
                                                            </div>
                                                        </div>
                                                    )
                                                })
                                                : 'No Results Found'
                                        }
                                    </>
                                    :
                                    <InfiniteScroll
                                        dataLength={currentPage * 20}
                                        next={() => fetchUsers()}
                                        hasMore={hasMore}
                                        height={'100%'}
                                        className={`${Styles.userListScroll} scrollbar-none`}
                                        loader={<UserListLoader />}
                                    >
                                        {
                                            UsersList?.map((user) => {
                                                return (
                                                    <div key={user._id} className={`${Styles.userRow} dflexCenter my-2 gap-3`}>
                                                        <input
                                                            type="checkbox" value={user?._id} name={user._id} id={user._id}
                                                            onChange={() => handleChecked(user)}
                                                            checked={selectedUsers.some((selUser) => selUser._id === user._id)}
                                                        />
                                                        <RenderAvatar image={user?.profilePicUrl} name={`${user?.firstName} ${user?.lastName}`} size='small' varaint='round' />
                                                        <div className={Styles.userDetails}>
                                                            <Heading label={`${user?.firstName} ${user?.lastName}`} variant='heading4' customClasses='m-0 p-0' />
                                                            <p>{user?.email}</p>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </InfiniteScroll>
                            }
                        </SkeletonLoading>
                    </div>
                    <div>
                        <Button label='Delete Selected' color='secondary' onClick={onDelete} />
                        <Button label='Cancel' variant='transparent' color='gray' onClick={() => setShow(false)} />
                    </div>
                </OffcanvasBody>
            </Offcanvas>

            <CommonModal
                show={showDeleteModal}
                setShow={(e) => setShowDeleteModal(e)}
                Component={<DeleteUsersModalBody selectedUsers={selectedUsers} callback={afterDelete} />}
                backdrop="static"
            />
        </>
    )
}

export default DeleteUserOffCanvas