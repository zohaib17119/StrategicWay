import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useSelector } from 'react-redux';
import { useSearch } from 'src/hooks/form/useSearch';
import Styles from './styles.module.scss';
import Search from "../common/Search";
import DirectUserCard from './components/userCard';
import { RootState } from 'src/store';
import { IDirectMessagesList } from 'src/types/chat';
import { ChatType } from 'src/enums/messageEnum';
import { useMessages } from 'src/hooks/form/useMessages';
import { Spinner } from 'react-bootstrap';
import { useAuth } from 'src/hooks/useAuth';
import axios from 'axios';
const baseUrl = import.meta.env.VITE_APP_SEARCH_URL;

export default function GridChatSearch() {
  const navigate = useNavigate();
  const { getDirectChatIdUsingUserIds } = useMessages(null)
  const { searchInTypesense } = useSearch();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchedUserList, setSearchedUserList] = useState([]);
  const [searchedUser, setSearchedUser] = useState([]);
  const [searchedChat, setSearchedChat] = useState([]);
  const [delay, setDelay] = useState<NodeJS.Timeout | null>(null);
  const [hasMoreInboxItems, setHasMoreInboxItems] = useState(true);
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const directMessageList = useSelector((state: RootState) => state.Chat.directConversationSideBar);
  const { userProfiles: userAssociations } = useAuth();
  const SearchUserByText = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    setSearchedChat([]);
    if (query.length > 2) {
      setLoading(true)
      if (delay) clearTimeout(delay);
      const newDelay = setTimeout(async () => {
        let load = 0
        const endPoint = '/user/user-profile/search';
        const body = {
          query,
          query_by: 'firstName,lastName',
          filtered_by: `businessId:${user?.businessId}`,
        };
        searchInTypesense({ endPoint, body }).then((res) => {
          setSearchedUser(res?.payload?.data)
          load = load + 1;
          if (load == 2) {
            setLoading(false)
          }

        });
        const chatendPoint = '/chat/search';
        const chatbody = {
          query,
          query_by: 'text',
          filtered_by: `businessId:${user?.businessId}`,
        };
        console.log("user", user)
        axios.get(`${baseUrl}/chat/get-all-direct-chats/${user?.businessId}/${user?._id}?searchText=${query}`).then((res) => {
          let dataSearched = res?.data?.data?.chats?.map((item) => {
            return { document: { ...item } }
          })
          setSearchedChat(dataSearched)
          load = load + 1;
          if (load == 2) {
            setLoading(false)
          }
        });
      }, 700);

      setDelay(newDelay);
    } else {
      setLoading(false)
      setSearchedUserList([]);
      setSearchedChat([]);
    }
  };

  useEffect(() => {
    if (searchedUser?.length > 0) {
      const setSearchUsers = searchedUser?.map((user: any) => ({
        username: `${user?.document?.firstName} ${user?.document?.lastName}`,
        userId: user?.document?._id,
        businessId: user?.document?.businessId,
      }));
      setSearchedUserList(setSearchUsers);
    }
  }, [searchedUser]);

  const navigateToDirectChat = async (chatMateId: string) => {

    const getDirectChatData = await getDirectChatIdUsingUserIds({
      chatCreatorId: user?._id,
      chatRecipientId: chatMateId,
      businessId: user?.businessId,
    });
    if (!getDirectChatData) return
    navigate(`/messages/direct/${getDirectChatData.id}`, {
      state: {
        chatType: ChatType?.Direct,
        to: chatMateId,
        isChatInfoAvailable: true,
        currentDirectChat: getDirectChatData,
      },
    });
  }

  useEffect(() => {
    if (searchQuery?.length <= 2) {
      setSearchedChat([]);
      setSearchedUserList([]);
    }
  }, [searchQuery]);

  return (
    <div className={Styles.ChatMainWrapper}>
      <div className={Styles.ChatHeading}>Chat</div>
      <div className={Styles.ChatSearchWrapper}>
        {loading && <Spinner className={Styles.SearchLoader} size="sm" variant='primary' animation="border" />}
        <Search
          variant="search1"
          icon={true}
          placeholder="Search keyword..."
          size="x-small"
          onChange={SearchUserByText}
        />
      </div>
      <div className={Styles.ChatContent}>
        <InfiniteScroll
          dataLength={directMessageList.length}
          next={() => console.log('Fetching more messages...')}
          hasMore={hasMoreInboxItems}
          height={350}
          loader={
            Object?.values(directMessageList)?.flat()?.length >= 10 && (
              <div className={"text-center my-2"}>Loading! Please wait...</div>
            )
          }
          endMessage={<p className={Styles.loadingComMsg}>Yay! You have seen it all</p>}>
          {searchedUserList?.length > 0 && searchQuery?.length > 2 && (
            <>
              <div className={Styles.ChatHeading} >Connections</div>
              {searchedUserList.map((chatMate) => {
                return (
                  user?._id == chatMate?.userId ? null :  //to prevent users own name to appear as connection
                    <DirectUserCard
                      key={chatMate?.userId}
                      username={chatMate?.username}
                      chatMateName={chatMate?.username}
                      chatMateId={chatMate?.userId}
                      businessId={chatMate?.businessId}
                      onClick={() => navigateToDirectChat(chatMate?.userId)}
                    />)
              })}
            </>
          )}

          {directMessageList?.length > 0 && searchQuery?.length <= 2 && (
            <>
              <h3 className={Styles.ChatHeading}>Messages</h3>
              {directMessageList.map((directMessage: IDirectMessagesList, index: number) => {
                const chatMateId = directMessage?.participants?.find((id) => id !== user?._id);
                const chatMateInfo = userAssociations?.find((usr) => usr?._id === chatMateId);
                const lastSentMessage = directMessage?.lastSentMessage;
                const lastSentMessageTime = moment(lastSentMessage?.createdAt)?.format(moment()?.isSame(moment(lastSentMessage?.createdAt), 'year') ? 'MMM DD' : 'MMM DD YYYY');
                const username = `${chatMateInfo?.firstName || ''} ${chatMateInfo?.lastName || ''}`.trim() || 'Anonymous';

                return (
                  <DirectUserCard
                    key={index + 1}
                    username={username}
                    chatMateName={username}
                    lastSentMessage={lastSentMessage}
                    chatMateId={chatMateId}
                    businessId={user?.businessId}
                    lastSentMessageTime={lastSentMessageTime}
                    onClick={() =>
                      navigate(`/messages/direct/${directMessage?.id}`, {
                        state: {
                          chatType: ChatType?.Direct,
                          to: chatMateId,
                          isChatInfoAvailable: true,
                          currentDirectChat: directMessage,
                        },
                      })
                    }
                  />
                )
              })}
            </>
          )}

          {searchedChat?.length > 0 && searchQuery?.length > 2 && (
            <>
              <div className={Styles.ChatHeading}>Messages Found</div>
              {searchedChat?.map((chatMate) => {
                const MatchMessage = chatMate?.document;
                const chatMateInfo = userAssociations?.find((usr) => usr?._id == chatMate?.document?.senderId);
                const username = `${chatMateInfo?.firstName || ''} ${chatMateInfo?.lastName || ''}`.trim() || 'Anonymous';
                const MessageCreatedTime = chatMate?.document?.createdAt ? moment(Number(chatMate?.document?.createdAt))?.format('MMM DD') : '';
                return (
                  <DirectUserCard
                    key={chatMate?.document?.createdBy}
                    username={username}
                    chatMateName={username}
                    chatMateId={chatMate?.document?.senderId}
                    lastSentMessage={MatchMessage}
                    businessId={user?.businessId}
                    lastSentMessageTime={MessageCreatedTime}
                    onClick={() =>
                      navigate(`/messages/direct/${chatMate?.document?.chatId}`, {
                        state: {
                          chatType: ChatType?.Direct,
                          to: chatMate?.document?.createdBy,
                          isChatInfoAvailable: true,
                          currentDirectChat: chatMate?.document,
                        },
                      })
                    }
                  />
                )
              })}
            </>
          )}
          {searchQuery?.length > 2 && !loading && searchedUserList?.length === 0 && searchedChat?.length === 0 && (
            <p className="f12 text-center my-2">No results found</p>
          )}
        </InfiniteScroll>
      </div>
    </div>
  );
}