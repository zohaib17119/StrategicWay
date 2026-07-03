import { lazy, useEffect, useRef, useState } from 'react';
import Styles from './styles.module.scss'
import InfiniteScroll from 'react-infinite-scroll-component';
import SkeletonLoading from 'src/components/SkeletonLoading';
import { useCrm } from 'src/hooks/form/useCrm';
import { FaChevronDown } from 'react-icons/fa6';
const UserListLoader = lazy(() => import("src/components/SkeltonLoaders/UserListLoader"));

interface ISelectObjWithDbSearch {
    selectedUsers: any[];
    setSelectedUsers: any
    multiple?: boolean;
    label?: string;
    placeholder?: string
}

const SelectObjWithDbSearch = ({ multiple = false, selectedUsers, setSelectedUsers, placeholder = "Select ..", ...props }: ISelectObjWithDbSearch) => {
    const [hasMore, setHasMore] = useState(true)
    const [OptionList, setOptionList] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [SearchText, setSearchText] = useState('')
    const [ShowList, setShowList] = useState(false)


    const { getContacts, store: { status } } = useCrm(null)

    const divRef = useRef(null);

    // show hide dropdown func
    const handleClickOutside = (event) => {
        if (divRef.current && !divRef.current.contains(event.target)) {
            setShowList(false);
        }
    };


    const handleChecked = (user) => {
        setShowList(false);
        const userExists = selectedUsers.some((selUser) => selUser._id === user._id);
        if (!multiple) {
            if (userExists) {
                return setSelectedUsers([]);
            }
            return setSelectedUsers([user]);
        }
        if (userExists) {
            const newUsers = selectedUsers.filter((selUser) => selUser._id !== user._id);
            setSelectedUsers(newUsers);
        } else {
            setSelectedUsers([...selectedUsers, user]);
        }
    }

    const fetchUsers = async (fetchNew = false) => {
        if (fetchNew) {
            const result = await getContacts({
                page: currentPage,
                limit: 10,
                query: ``
            })
            setOptionList(result?.payload?.data?.result?.data)
        } else {
            const result = await getContacts({ page: currentPage, limit: 10, query: '' })
            if (!result?.payload?.data?.result?.data.length) return setHasMore(false)
            setOptionList([...OptionList, ...result?.payload?.data?.result?.data])
            setCurrentPage(prevState => prevState + 1)
        }

    };



    useEffect(() => {
        fetchUsers()
    }, []);



    const getSearchResults = async (query: string) => {
        const result = await getContacts({
            page: 1,
            limit: 10,
            query: query
        })
        setOptionList(result?.payload?.data?.result?.data)
    }

    useEffect(() => {
        if (SearchText.length > 2) {
            getSearchResults(`name=${SearchText}`)
        }
        if (!SearchText.length) {
            getSearchResults(``)
        }
    }, [SearchText]);



    // show hide dropdown 
    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);




    return (
        <div onFocus={() => setShowList(true)} ref={divRef} className={Styles.listSelectMain}>
            {props.label && (
                <label className="pb-2 f16" htmlFor="labelSelect">
                    {props.label}
                </label>
            )}


            <div className={Styles.inputSearchMain}>
                <input
                    className={Styles.inputSearch}
                    name='search'
                    placeholder={selectedUsers?.length ? selectedUsers[0]?.name : placeholder}
                    onChange={(e) => setSearchText(e?.target?.value)}
                />
                <span className={Styles.dropDownIcon}> <FaChevronDown /> </span>
            </div>

            {
                ShowList ?
                    <div className={`${Styles.listMain} scrollbar-none`}>
                        <SkeletonLoading
                            loaded={status !== "pending"}
                            loader={<UserListLoader />}
                        >
                            <InfiniteScroll
                                dataLength={currentPage * 20}
                                next={() => fetchUsers()}
                                hasMore={hasMore}
                                height={'100%'}
                                className={`${Styles.listScroll} scrollbar-none`}
                                loader={<UserListLoader />}
                            >
                                {
                                    OptionList?.map((ele) => {
                                        return (
                                            <div key={ele._id} className={`${Styles.objRow} dflexCenter my-2 gap-2 graphik-reg`}>
                                                <input
                                                    type="checkbox" value={ele?._id} name={ele._id} id={ele._id}
                                                    onChange={() => handleChecked(ele)}
                                                    checked={selectedUsers?.some((selUser) => selUser._id === ele._id)}
                                                />
                                                <p className='f18'>{ele?.name}</p>
                                            </div>
                                        )
                                    })
                                }
                            </InfiniteScroll>
                        </SkeletonLoading>
                    </div>
                    : ''
            }
        </div>
    )
}

export default SelectObjWithDbSearch