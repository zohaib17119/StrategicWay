import { useEffect, useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import Search from "src/components/common/Search";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import { useSearch } from "src/hooks/form/useSearch";
import { Spinner } from 'react-bootstrap';
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import RenderAvatar from "src/components/common/RenderAvatar";
import { getAllUsersIncludingMyProfile } from "src/store/apps/auth";
import { useMessages } from "src/hooks/form/useMessages";
import { useNavigate } from "react-router";
// chat 1234
const CreateNewDirectChatModal = ({ show, onHide,  unNecessaryUsers }) => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
    const DBUser = useAppSelector((state) => state?.auth?.userWithMyProfile);
    const { searchInTypesense, store: { searchResult, status: searchStatus } } = useSearch()
    const [AllUser, setAllUser] = useState([])
    const [selectedParticipants, setSelectedParticipants] = useState(null)
    const [Searchtext, setSearchtext] = useState("")
    const [TypesenseLoading, setTypesenseLoading] = useState(false)
    const {getDirectChatIdUsingUserIds} = useMessages()
    useEffect(() => {
        
        if (!DBUser?.length) {
            dispatch(getAllUsersIncludingMyProfile({ 
                pagination: { page: 1, limit: 100 }, 
                includeMyProfile: false 
            }));
        }
        
    }, []);
    const handleChange = (e: any) => {
        const searchValue = e?.target?.value;
        setSearchtext(searchValue);
    }

    const CheckUnNecessaryUsersInSearchedArray = () => {
        let filteredUsers = searchResult?.filter(inUser =>  !unNecessaryUsers?.some(unNecessary => unNecessary?._id === inUser?.document?._id))
        setAllUser(filteredUsers?.map((el) => el?.document) || [])
        setTypesenseLoading(false)
    }

    const SelectedUser = (user) => {
                setSelectedParticipants(user)

    }

    const handleConfirm = () => {
        navigateToDirectChat(selectedParticipants?._id)
        onHide()
    }

    useEffect(() => {
        if (!DBUser?.length) return
        setAllUser(DBUser?.filter(AllUsers => !unNecessaryUsers?.some(unNecessary => unNecessary?._id === AllUsers?._id)))
    }, [DBUser, unNecessaryUsers])

    useEffect(() => {
        if (Searchtext?.length > 2) {
            const delay = setTimeout(async () => {
                setTypesenseLoading(true)
                const endPoint = '/user/user-profile/search';
                const body = {
                    query: Searchtext,
                    query_by: 'firstName,lastName',
                    filtered_by: `businessId:${user?.businessId}`,
                };
                searchInTypesense({ endPoint, body });
            }, 1200);
            return () => clearTimeout(delay);
        } else {
            setTypesenseLoading(false)
            setAllUser(DBUser?.filter(AllUsers => !unNecessaryUsers?.some(unNecessary => unNecessary?._id === AllUsers?._id)));
        }
    }, [Searchtext]);

    useEffect(() => {
        if (!Searchtext?.length) return
        CheckUnNecessaryUsersInSearchedArray()
    }, [searchResult])


    const navigateToDirectChat = async (chatMateId: string) => {
    
        const getDirectChatData = await getDirectChatIdUsingUserIds({
          chatCreatorId: user?._id,
          chatRecipientId: chatMateId,
          businessId: user?.businessId,
        });
        if (!getDirectChatData) return
        navigate(`/messages/direct/${getDirectChatData.id}`, {
          state: {
            chatType: "direct-chat",
            to: chatMateId,
            isChatInfoAvailable: true,
            currentDirectChat: getDirectChatData,
          },
        });
      }
    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
            className="rounded-5">
            <div className={Styles.HeaderMainWrapper}>
                <div className="w-25">
                    <Heading label="Select Recipient" variant="heading3" customClasses="f24 graphik-semibold" />
                </div>
                <div className="w-50">
                    <Search
                        onChange={handleChange}
                        placeholder="Search People" icon={true} variant="search1" iconColor="primary" />
                </div>
            </div>
            <Row className={`p-0 m-0 my-4 ${Styles.UserInfoMainWrapper}`}>
                {TypesenseLoading ? <div className="text-center my-2"><Spinner animation="border" className='text-center' /></div>
                    : AllUser?.length ? AllUser?.filter((el) => el?.isActive)?.map((el, index) => {
                        if(el?.email == "robi@stretegic.com") return 
                        return (
                            <Col key={index} xl={2} lg={2} md={4} sm={8}  >
                                <div className={`${Styles.UserInfoMain} ${selectedParticipants?._id == el?._id ? Styles.Active : null} ${!el?.isActive ? 'user-offline-opacity' : null}`} onClick={el?.isActive ? () => SelectedUser(el) : null}>
                                    <div>
                                        <RenderAvatar name={`${el?.firstName} ${el?.lastName}`} image={el?.profilePicUrl} size='medium' varaint='round' />
                                    </div>
                                    <div className={Styles.UserName}>{capitalizeUppercaseSentence(el?.firstName) + " " + capitalizeUppercaseSentence(el?.lastName)}</div>
                                </div>
                            </Col>
                        )
                    }) : <p className='c-gray  f16 text-center'>No User Found</p>}
            </Row>
            <Row className="mt-2 p-0 m-0">
                <Button label="Confirm"
                disable={selectedParticipants == null ? true : false}
                    onClick={() => handleConfirm()}
                    variant="filled"
                    color="primary"
                />
            </Row>
        </Modal>
    )
}

export default CreateNewDirectChatModal