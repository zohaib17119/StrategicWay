import { lazy, useEffect, useRef, useState } from 'react';
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import { useBusiness } from 'src/hooks/form/useBusiness';
import InfiniteScroll from 'react-infinite-scroll-component';
import SearchAndSelectUserInput from 'src/components/SearchAndSelectUserInput';
import { useSearch } from 'src/hooks/form/useSearch';
import SkeletonLoading from 'src/components/SkeletonLoading';
const UserListLoader = lazy(() => import("src/components/SkeltonLoaders/UserListLoader"));

interface IUserListSelect {
    selectedUsers: any[];
    setSelectedUsers: any
    multiple?: boolean;
    label?: string;
    disabled?: boolean;
    varaint?: "borderless" | "round" | "directMessage" | "squared";
}

const UserListSelect = ({ multiple = false, selectedUsers, setSelectedUsers, disabled = false, varaint = "round", ...props }: IUserListSelect) => {
    const { getBusinessUsersForDelete, getBusinessUsers } = useBusiness(null)
    const [hasMore, setHasMore] = useState(true)
    const [UsersList, setUsersList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [SearchInpLength, setSearchInpLength] = useState(0)
    const [ShowList, setShowList] = useState(false)


    const { store: { searchResult, status: searchStatus } } = useSearch()

    const divRef = useRef(null);

    // show hide dropdown func
    const handleClickOutside = (event) => {
        if (divRef.current && !divRef.current.contains(event.target)) {
            setShowList(false);
        }
    };


    const handleChecked = (user) => {
        const userExists = selectedUsers.some((selUser) => selUser._id === user._id);
        if (!multiple) return setSelectedUsers([user]);
        if (userExists) {
            const newUsers = selectedUsers.filter((selUser) => selUser._id !== user._id);
            setSelectedUsers(newUsers);
        } else {
            setSelectedUsers([...selectedUsers, user]);
        }
    }

    const fetchUsers = async (fetchNew = false) => {
        if (fetchNew) {
            const result = await getBusinessUsers({ page: 1, limit: 10, query: 'includeMyProfile=true' })
            setUsersList(result)
        } else {
            const result = await getBusinessUsers({ page: 1, limit: 10, query: 'includeMyProfile=true' })
            if (!result.length) return setHasMore(false)
            setUsersList([...UsersList, ...result])
            setCurrentPage(prevState => prevState + 1)
        }

    };



    useEffect(() => {
        fetchUsers()
    }, []);



    // show hide dropdown 
    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);



    return (
        <div onFocus={() => setShowList(true)} ref={divRef} className={Styles.userlistSelectMain}>
            {props.label && (
                <label className="pb-2 f16" htmlFor="labelSelect">
                    {props.label}
                </label>
            )}
            <SearchAndSelectUserInput
                searchField="firstName , lastName"
                endPoint="/user/user-profile/search?showInActiveUsers=true"
                layoutType='hideDropdown'
                inpLengthChk={true}
                setInpLength={(e) => setSearchInpLength(e)}
                placeholder={!multiple && selectedUsers?.length ? `${selectedUsers[0].firstName} ${selectedUsers[0].lastName}` : 'Select User '}
                disable={disabled}
                varaint={varaint}
                placeholderColor={selectedUsers?.length ? 'blackColor' : 'grayColor'}
            />
            {
                ShowList && !disabled ?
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
                                                        <div key={SearchedUser._id} className={`${Styles.userRow} dflexCenter my-2 gap-2`}>
                                                            <input
                                                                type="checkbox" value={SearchedUser?._id} name={SearchedUser._id} id={SearchedUser._id}
                                                                onChange={() => handleChecked(SearchedUser?.document)}
                                                                checked={selectedUsers?.some((selUser) => selUser._id === SearchedUser?.document?._id)}
                                                            />
                                                            <RenderAvatar
                                                                image={SearchedUser.document?.profilePicUrl}
                                                                name={`${SearchedUser.document?.firstName} ${SearchedUser.document?.lastName}`}
                                                                varaint="round"
                                                                size='m-small'
                                                            />
                                                            <div className={Styles.userDetails}>
                                                                <p className='f18'>{SearchedUser.document?.firstName} {SearchedUser.document?.lastName}</p>
                                                                <p className='f16'>{SearchedUser.document?.email}</p>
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
                                                    <div key={user._id} className={`${Styles.userRow} dflexCenter my-2 gap-2`}>
                                                        <input
                                                            type="checkbox" value={user?._id} name={user._id} id={user._id}
                                                            onChange={() => handleChecked(user)}
                                                            checked={selectedUsers?.some((selUser) => selUser._id === user._id)}
                                                        />
                                                        <RenderAvatar image={user?.profilePicUrl} name={`${user?.firstName} ${user?.lastName}`} size='m-small' varaint='round' />
                                                        <div className={Styles.userDetails}>
                                                            <p className='f18'>{user?.firstName} {user?.lastName}</p>
                                                            <p className='f16'>{user?.email}</p>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </InfiniteScroll>
                            }
                        </SkeletonLoading>
                    </div>
                    : ''
            }
        </div>
    )
}

export default UserListSelect