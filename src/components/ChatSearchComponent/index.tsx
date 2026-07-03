import { useState, useEffect, useRef, lazy, useMemo, useCallback } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import uniqBy from "lodash/uniqBy";
import debounce from "lodash/debounce";
import { FaSearch } from "react-icons/fa";
import Styles from "./styles.module.scss";
import { ImSpinner8 } from "react-icons/im";
import { FileStorage } from "src/Services/FileStorage.service";
import { useSearch } from "src/hooks/form/useSearch";
import Skeleton from "react-loading-skeleton";
import { useAppSelector } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import axios from "axios";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));

interface ISearchInput {
  icon?: boolean;
  endPoint: string;
  searchField: string;
  redirectUrl?: string;
  variant?: "search1" | "search3";
  iconColor?: "primary" | "secondary";
  searchType?: string;
  searchResultVarient?: string;
  placeholder?: string;
  size?: "small";
  onClose?: Function;
  onReplyPress?: React.MouseEventHandler<HTMLElement>;
  routingParams?: object;
  customClasses?: string;
  showAvatar?: boolean;
  buttonFunc?: () => void;
  onPressSearchMessage: () => void;
  redirect?: boolean;
  setInpLength?,
  inpLengthChk?: boolean;
  hideDropdown?: boolean;
}
const ChatSearchComponent = ({
  endPoint,
  searchField,
  icon = true,
  variant = "search1",
  searchResultVarient,
  redirectUrl,
  customClasses = "customClasses",
  iconColor = "primary",
  placeholder = "Search...",
  searchType,
  size,
  buttonFunc,
  onClose = () => { },
  onReplyPress = () => { },
  routingParams = null,
  showAvatar = false,
  redirect = false,
  setInpLength,
  inpLengthChk = false,
  hideDropdown = false,
  onPressSearchMessage = () => { }
}: ISearchInput) => {
  const baseUrl = import.meta.env.VITE_APP_SEARCH_URL;
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const validOptionForSearch = ["groupChat", "subSpaceChat"];

  const { permission, user } = useAuth();

  const chatId: string = params?.id
  const [searchResult, setSearchResult] = useState([])
  const [searchStatus, setSearchStatus] = useState("idle")
  const inboxUsers = useAppSelector((state) => state.inboxChat.inboxUsers);
  const { userProfiles: userAssociations } = useAuth();

  // unique users
  const toAndFromUsers = uniqBy([...inboxUsers, user?._id], "_id");
  // remove last index
  toAndFromUsers.pop();

  const getUserFromId = (id: string) => {
    return toAndFromUsers.find((user) => user?._id === id);
  };

  //new search
  useEffect(() => {
    const text = query.trim();

    if (inpLengthChk) {
      setInpLength(text.length);
    }

    // agar input empty ho jaye to results reset kar do
    if (!text) {
      setSearchResult([])
      return;
    }

  }, [query, inpLengthChk]);

  // handleSearch ko separate function banao
  const handleSearch = useCallback(async (text: string) => {
    setSearchResult([])

    try {
      let response;
      if (window?.location.pathname?.includes("subspaces")) {
        response = await axios.get(
          `${baseUrl}/chat/search-subspace-messages-by-firebase-chatId/${user?.businessId}/${params?.subspaceId}?searchText=${text}`
        );
      } else {
        response = await axios.get(
          `${baseUrl}/chat/search-workspace-messages-by-firebase-chatId/${user?.businessId}/${params?.id}?searchText=${text}`
        );
      }

      const messages = response?.data?.data?.messages || [];
      setSearchResult(messages.map((item) => ({ document: { ...item } })));
      setSearchStatus("idle")
    } catch (error) {
      console.error("Search error:", error);
      setSearchStatus("idle")
    }
  }, [baseUrl, user?.businessId, params]);

  // Debounce version ek hi bar define karni hai
  const debouncedSearch = useMemo(() => debounce(handleSearch, 800), [handleSearch]);

  // ye effect sirf query change pe chalega
  useEffect(() => {
    const text = query.trim();
    if (text) debouncedSearch(text);

    // cleanup debounce on unmount
    return () => {
      debouncedSearch.cancel();
    };
  }, [query, debouncedSearch]);
  //new search
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchStatus("pending")
    setQuery(value);
    if (!value?.length) {
      setSearchResult([])
    }

  };

  const divRef = useRef(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (divRef.current && !divRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleDocumentClick);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    const event = {
      target: {
        value: ''
      }
    }
    handleInputChange(event);
  }, [location])

  return (
    <div ref={divRef} className={`position-relative w-100 ${Styles.SearchParent}`}>
      <div className={Styles.DirectChatSearchMain}>
        {icon ? <button className={Styles.SearchedIcon} onClick={() => buttonFunc()}><FaSearch /></button> : null}
        <div className={Styles.ChatSearchInput}>
          <input
            type="search"
            placeholder={placeholder}
            value={query}
            onChange={handleInputChange}
            onFocus={() => setShowDropdown(true)}
          />
        </div>
        {searchStatus === "pending" && query?.length ? <span className={Styles.loadingSpinner}><ImSpinner8 /></span> : null}
      </div>
      <div className={`position-absolute w-100 ${Styles.zifour}`} >

        {showDropdown && searchResult?.length && query?.length && !hideDropdown ? (
          <ul className={Styles.DropdownBoxMain}>
            {searchResult?.map((res, index) => {
              const messageCreatorInfo = userAssociations.find((user) => user._id === res?.document?.senderId);
              const username = messageCreatorInfo?.firstName || messageCreatorInfo?.lastName ? `${messageCreatorInfo?.firstName || ''} ${messageCreatorInfo?.lastName || ''}`.trim() : 'Anonymous';
              return (
                <li
                  key={index}
                  className="my-1 cursor-pointer f20 d-flex gap-2"
                  onClick={() => {
                    onPressSearchMessage(res);
                    setShowDropdown(false);
                    setSearchResult([]);
                    setQuery("");

                  }}
                >
                  <div className="w-100 border-bottom pt-1">
                    <div className="row align-items-center">
                      <div className="col-lg-12 p-0 d-flex  gap-3 ">
                        <div>
                          {showAvatar ? (
                            <RenderAvatar
                              image={FileStorage.userProfileGet(user?.businessId, res.document?.senderId)}
                              name={`${username}`}
                              varaint="round"
                              size="m-small"
                            />
                          ) : (
                            ""
                          )}
                        </div>
                        <div>
                          <p className="f15 ml-3">{username}</p>
                          <span className="f13">
                            {res?.document[searchField].slice(0, 50).split(new RegExp(`(${query})`, 'gi')).map((part, i) => (
                              part.toLowerCase() === query.toLowerCase() ?
                                <span className={Styles.blueText} key={i}>{part}</span> :
                                part
                            ))}
                            {res?.document[searchField].length > 50 && '...'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : null}
        {searchStatus !== 'idle' && showDropdown && !searchResult?.length && query?.length >= 2 && !hideDropdown ?
          <div className={Styles.DropdownBoxMain}>
            {searchStatus === 'pending' ?
              <>
                <div className='mt-3 mb-3 w-100'>
                  <Skeleton height={40} />
                </div>
                <div className='mt-3 mb-3 w-100'>
                  <Skeleton height={40} />
                </div>
                <div className='mt-3 mb-3 w-100'>
                  <Skeleton height={40} />
                </div>
              </>
              : <div className={Styles.NoResultFound}>No Search Results...</div>}
          </div>
          : null}
      </div>
    </div>
  );
};

export default ChatSearchComponent;
