import { useEffect, useState } from 'react'
import Button from 'src/components/common/Button';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { useCrm } from 'src/hooks/form/useCrm';
import Styles from './styles.module.scss'
import TooltipCustom from 'src/components/common/TooltipCustom';
import { MdOutlineCall, MdOutlineEmail } from 'react-icons/md';
import { FaLinkedin } from 'react-icons/fa6';
import { GrAnnounce } from "react-icons/gr";
import InfiniteScroll from 'react-infinite-scroll-component';
import RecommendationLoader from 'src/components/SkeltonLoaders/WorkspaceCommentsLoader';
import Search from 'src/components/common/Search';
import Heading from 'src/components/common/Heading';


const ContactsRecommendationTab = () => {

    const {
        getContacts,
        addContactToList,
        store: { listContacts }
    } = useCrm(null);


    const [hasMore, setHasMore] = useState(true);
    const [ContactsList, setContactsList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [searchText, setSearchText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSearching, setIsSearching] = useState(false);


    const fetchContacts = async (fetchNew = false) => {
        if (fetchNew) {
            setIsLoading(true);
            const result = await getContacts({ page: currentPage, limit: 10, query: `` })
            setContactsList(result?.payload?.data?.result || [])
            setIsLoading(false);
        } else {
            const result = await getContacts({ page: currentPage, limit: 10, query: `` })
            if (!result?.payload?.data?.result?.length) return setHasMore(false)
            setContactsList([...ContactsList, ...result?.payload?.data?.result])
            setCurrentPage(prevState => prevState + 1)
        }

    };


    useEffect(() => {
        setIsLoading(true);
        fetchContacts(true).then(() => {
            setCurrentPage(2); // Set to 2 since we fetched page 1
        });
    }, []);


    const getNewContacts = async () => {
        setIsLoading(true);
        const result = await getContacts({ page: 1, limit: 10, query: `` })
        setContactsList(result?.payload?.data?.result || [])
        setCurrentPage(2); // Reset to page 2 for next infinite scroll
        setHasMore(true); // Reset hasMore when getting fresh data
        setIsLoading(false);
    }

    useEffect(() => {
        if (!searchText.length && !isSearching) {
            getNewContacts()
        }
    }, [searchText]);



    useEffect(() => {
        if (!listContacts.length && !ContactsList.length) return
        const filteredArray = ContactsList.filter(objA =>
            !listContacts.some(objB => objB._id === objA._id)
        );
        if (filteredArray.length) {
            setContactsList(filteredArray)
        }

    }, [listContacts])


    const handleSearch = async () => {
        if (searchText.length > 2) {
            setIsSearching(true);
            setIsLoading(true);
            const result = await getContacts({
                page: 1,
                limit: 10,
                query: `name=${searchText}`
            })
            
            const searchResults = result?.payload?.data?.result || [];
            setContactsList(searchResults);
            
            // Disable infinite scroll for search results
            setHasMore(false);
            setIsLoading(false);
            setIsSearching(false);
        }
    }

    // Reset search state when search text is cleared
    useEffect(() => {
        if (!searchText.length) {
            setIsSearching(false);
        }
    }, [searchText]);


    return (
        <>
            <div className="my-3">
                <Search
                    placeholder="Search Keyword"
                    size="x-small"
                    icon={true}
                    variant="underline"
                    onChange={(e) => setSearchText(e.target.value)}
                    buttonFunc={() => handleSearch()}
                />
            </div>
            <div className={Styles.contactRecommendationListMain}>
                <InfiniteScroll
                    dataLength={ContactsList.length}
                    next={fetchContacts}
                    hasMore={hasMore && !isSearching && !searchText.length}
                    height={"auto"}
                    className={`${Styles.contactListScroll}`}
                    loader={<RecommendationLoader />}
                >

                    {
                        (isLoading && ContactsList.length === 0) || isSearching ? (
                            <RecommendationLoader />
                        ) : (
                        ContactsList?.length ? (
                            ContactsList?.map((contact) => {
                                return (
                                <div className='d-flex align-items-center' key={contact._id}>
                                    <div className={Styles.announceIcon}>
                                        <GrAnnounce className='f18'/>
                                    </div>
                                    <div key={contact._id} className={`${Styles.contactRecommendationCard} ${Styles.contactCard}`}>

                                        <div className={Styles.cardHeader}>
                                            <span className='graphik-reg f12 c-primary text-uppercase'>
                                                {contact.stage || 'PROSPECT'}
                                            </span>
                                        </div>

                                        {/* Main content */}
                                        <div className={Styles.cardContent}>
                                            <div className={Styles.profileSection}>
                                                <RenderAvatar 
                                                    image={contact?.profilePicUrl} 
                                                    name={contact?.name || 'User'} 
                                                    size='m-small' 
                                                    varaint='round' 
                                                />
                                                <div className={Styles.profileInfo}>
                                                    <h3 className={Styles.contactName}>
                                                        {contact.name}
                                                    </h3>
                                                    <p className={Styles.jobTitle}>
                                                        {typeof contact.jobTitle === "string" ? contact.jobTitle : contact.jobTitle?.title}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Location */}
                                            {contact?.location && (
                                                <div className={Styles.locationSection}>
                                                    <span className={Styles.locationLabel}>Location</span>
                                                    <span className={Styles.locationValue}>
                                                        {contact?.location?.city}, {contact?.location?.country}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Footer with button and contact icons */}
                                        <div className={Styles.cardFooter}>
                                            <Button 
                                                label='Add to List' 
                                                type='button' 
                                                variant='filled' 
                                                size='smallBtn' 
                                                onClick={() => addContactToList(contact)}
                                            />
                                            <div className={Styles.contactIcons}>
                                                <TooltipCustom
                                                    icon={<MdOutlineEmail className='f20' />}
                                                    content={contact.email}
                                                    key='email'
                                                    placement='auto'
                                                    contentColor={'c-primary'}
                                                />
                                                <TooltipCustom
                                                    icon={<MdOutlineCall className='f20' />}
                                                    content={contact.phoneNumber}
                                                    key='phoneNumber'
                                                    placement='auto'
                                                    contentColor={'c-primary'}
                                                />
                                                <TooltipCustom
                                                    icon={<FaLinkedin className='f20' />}
                                                    content={contact?.linkedinUrl || "linkedin.com"}
                                                    key='linkedinUrl'
                                                    placement='auto'
                                                    contentColor={'c-primary'}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                )
                            })
                            ) : (
                                !isLoading && !isSearching && <Heading label="No Contacts Found" className='c-gray text-center f20 mt-4'/>
                            )
                        )
                    }
                </InfiniteScroll>
            </div>
        </>
    )
}

export default ContactsRecommendationTab