import React, { lazy, useEffect, useState } from "react";
import Search from "src/components/common/Search";
import Styles from "./styles.module.scss"
import IconButton from "src/components/common/IconButton";
import EngagementCompanyCard from "src/components/common/EngagementCompanyCard";
import EngagementProspectCard from "src/components/common/EngagementProspectCard";
import { useRobiAi } from "src/hooks/useRobiAi";
import CreateSequenceModal from "src/components/Modals/CreateSequenceModal";
import { toast } from "react-toastify";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import InfiniteScroll from "react-infinite-scroll-component";
import RecommendationLoader from "src/components/SkeltonLoaders/RecommendationLoader";
import { debounce } from "src/utils/debounce";
import SkeletonLoading from "src/components/SkeletonLoading";
import { useAuth } from "src/hooks/useAuth";

const ToggleButton = lazy(() => import("src/components/common/ToggleButton"));
const RobiBlueGif = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Gifs/RobiAiBlue.gif'
const robiIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiIcon.svg'
const robiColorIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg'
const ProspectIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Campaigns Icon 1.png";

const EngagementTab = () => {
    const { setRobiConnection, RobiConnection, setRobiTextInputOpen, ConnectingToVapi, organizationList: OrganizationList, setOrganizationList, SelectedPeoplesForSequence, setSelectedPeoplesForSequence, fetchOrganizationWithPersona } = useRobiAi()

    const [ShowCreateModal, setShowCreateModal] = useState(false)
    const [NewContactForAddInSequence, setNewContactForAddInSequence] = useState({})
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false)
    const [NoOrganizationError, setNoOrganizationError] = useState(false)
    const [searchText, setSearchText] = useState("")

    const { permission, user } = useAuth();

    // robi Toggle button permission
    const robiPermission = checkpermissionFunction(permission, 'robiAi', user?.role_code);

    const handleChange = (e: any) => {
        const value = e?.target?.value;
        handleSearch(value);
    };

    const handleSearch = debounce((value: string) => {
        debounce(async () => {
            setIsLoading(true)
            setOrganizationList([])
            setCurrentPage(1)
            // @ts-ignore
            await fetchOrganizationWithPersona(currentPage, 10, value);
            setIsLoading(false)
            setSearchText(value)
            if (!OrganizationList.length) {
                setNoOrganizationError(true)
            } else {
                setNoOrganizationError(false)
            }
            if (!OrganizationList.length) return setHasMore(false)
            setHasMore(true)
            setCurrentPage(prevState => prevState + 1)
        }, 1000)();
    }, 2000);

    const HandlePeoplesAddToSequenceList = (contact) => {
        const isInSequencePage = location.pathname.includes("sequence");

        if (!isInSequencePage) {
            setShowCreateModal(true);
            setNewContactForAddInSequence(contact);
            return;
        }

        const isAlreadyInDB = SelectedPeoplesForSequence?.some(el => el?.apolloId === contact?.id);
        if (isAlreadyInDB) {
            toast.error("Already Exist In Selected Sequence");
            return;
        }

        const isAlreadySelected = SelectedPeoplesForSequence?.some(el => el?.id === contact?.id);
        const updatedSequence = isAlreadySelected
            ? SelectedPeoplesForSequence.filter(el => el?.id !== contact?.id)
            : [...SelectedPeoplesForSequence, { ...contact, isNew: true, isChecked: true }];

        setSelectedPeoplesForSequence(updatedSequence);
    };

    const fetchAdminEngagements = async (fetchNew = false) => {
        if (fetchNew) {
            setIsLoading(true)
            // @ts-ignore
            await fetchOrganizationWithPersona(currentPage, 10, searchText);
            setIsLoading(false)
            if (!OrganizationList.length) {
                setNoOrganizationError(true)
            } else {
                setNoOrganizationError(false)
            }
            if (!OrganizationList.length) return setHasMore(false)
            setHasMore(true)
            setCurrentPage(prevState => prevState + 1)
        } else {
            // @ts-ignore
            const res = await fetchOrganizationWithPersona(currentPage, 10, searchText);
            if (!res.length) return setHasMore(false)
            setOrganizationList([...OrganizationList, ...res])
            setCurrentPage(prevState => prevState + 1)
        }
    };
    useEffect(() => {
        fetchAdminEngagements(true)
    }, []);

    return (
        <>
            <div className="my-3">
                <Search placeholder="Search Keyword" size="x-small" icon={true} variant="underline" onChange={handleChange} />
            </div>
            <div className={`dflexCenter justify-content-end`}>
                <div className="dflexCenter">
                    {robiPermission === 'show' ? (
                        <>
                            <div className={Styles.robiAIIcon}>
                                <img fetchPriority="high" decoding="async"src={RobiConnection ? robiColorIcon : robiIcon} className="img-fluid w-75 cursor-pointer" style={RobiConnection ? {} : { opacity: "0.5" }}
                                    onClick={() => {
                                        setRobiConnection(!RobiConnection)
                                        setRobiTextInputOpen(false)
                                    }}
                                />
                            </div>
                            <IconButton
                                tooltipPlacement="top"
                                customClass="adjustThePadding"
                                content="Toggle AI Recommendation"
                                icon={
                                    <ToggleButton toggle={RobiConnection} size="small" color="primary"
                                        setToggle={() => {
                                            setRobiConnection(!RobiConnection)
                                            setRobiTextInputOpen(false)
                                        }}
                                    />
                                }
                            />
                        </>
                    ) : robiPermission === 'lock' ? (
                        <IconButton
                            tooltipPlacement="top"
                            customClass="adjustThePadding lockGlobalBtn"
                            content="Upgrade to get access"
                            icon={
                                <ToggleButton toggle={RobiConnection} customClasses="cursor-not-allowed" size="small" color="primary"
                                    setToggle={() => {
                                        setRobiConnection()
                                        setRobiTextInputOpen()
                                    }}
                                />}
                        />
                    ) : null
                    }
                </div>
            </div>
            <SkeletonLoading loaded={!isLoading} loader={<RecommendationLoader />}>
                {RobiConnection ?
                    <div className="text-center">
                        <img
                            src={RobiBlueGif}
                            alt="Logo"
                            className={`${Styles.robiBlueGif} ${ConnectingToVapi ? Styles.RobiAiloading : ""}`}
                        />
                    </div> : null
                }
                <InfiniteScroll
                    dataLength={currentPage * 8}
                    next={fetchAdminEngagements}
                    hasMore={hasMore}
                    height={"auto"}
                    className={`${!RobiConnection ? Styles.RecommendationScrollBar : Styles.AiRecommendationScrollBar}`}
                    loader={<RecommendationLoader />}
                >
                    {OrganizationList?.map((organization) => {
                        if (!organization?.id) return
                        return (
                            <React.Fragment key={organization.id}>
                                <EngagementCompanyCard
                                    ProfileImage={organization?.logo_url}
                                    CompanyName={organization?.name}
                                    CompanyDescription={organization?.short_description}
                                    LinkedInUrl={organization?.linkedin_url}
                                    CompanyField={organization?.industry}
                                    Location={`${organization?.city}, ${organization?.state}, ${organization?.country}`}
                                    Label={"COMPANY"}
                                    EmployeesCount={organization?.estimated_num_employees}
                                    {...organization}
                                />

                                <div className={Styles.ProspectMainWrapper}>
                                    <div className={Styles.ProspectMainWrapperWithLine}>
                                        {organization?.peoples?.map((people) => (
                                            <div className={Styles.ProspectCardMain} key={people.id}>
                                                <div className={Styles.ProspectIconMain}>
                                                    <img fetchPriority="high" decoding="async"src={ProspectIcon} alt="ProspectIcon" />
                                                </div>
                                                <EngagementProspectCard
                                                    ProfileImage={people?.photo_url}
                                                    EmployeeEmail={people?.email}
                                                    LinkedInUrl={people?.linkedin_url}
                                                    EmployeeName={people?.name}
                                                    Designation={people?.title}
                                                    Location={people?.country}
                                                    PhoneNumber={people?.phone_numbers}
                                                    Label={"PROSPECT"}
                                                    HandlePeoplesAddToSequenceList={HandlePeoplesAddToSequenceList}
                                                    {...people}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </React.Fragment>
                        );
                    })}
                </InfiniteScroll>
            </SkeletonLoading>

            <CreateSequenceModal show={ShowCreateModal} onHide={() => setShowCreateModal(false)} NewContactForAddInSequence={NewContactForAddInSequence} />
        </>
    );
};

export default EngagementTab;
