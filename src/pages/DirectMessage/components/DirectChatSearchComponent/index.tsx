import { useState, useEffect, useRef, lazy, useMemo, useCallback } from "react";
import { useLocation, useParams } from "react-router-dom";
import debounce from "lodash/debounce";
import Styles from "./styles.module.scss";
import { ImSpinner8 } from "react-icons/im";
import { FileStorage } from "src/Services/FileStorage.service";
import { fetchDirectChatSearchedMessages } from "src/Services/search.service";
import { IDirectMessage } from "src/types";
import { FaSearch } from "react-icons/fa";
import { formatMessageTime } from "src/utils/chat";
import SearchedMsgSkeleton from "./SearchedMsgSkeleton";
import { useAuth } from "src/hooks/useAuth";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));

interface ISearchInput {
  onPressSearchMessage: (msg: IDirectMessage) => void;
}

const ChatSearchComponent = ({ onPressSearchMessage }: ISearchInput) => {
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState<IDirectMessage[]>([]);
  const [searchStatus, setSearchStatus] = useState<"pending" | "idle">("idle");
  const [showDropdown, setShowDropdown] = useState(false);

  const params = useParams();
  const location = useLocation();
    const { user } = useAuth();
  const chatId: string = params?.id;
  const {userProfiles : userAssociations} = useAuth();
  const divRef = useRef<HTMLDivElement>(null);

  // The actual search function that calls your axios API.
  const performSearch = useCallback(
    async (text: string) => {
      if (text.length >= 2) {
        setSearchStatus("pending");
        try {
          const response = await fetchDirectChatSearchedMessages(text, chatId, user?.businessId);
          const documents = response.data.map((data: any) => data);
          setSearchResult(documents);
        } catch (error) {
          console.error("Search error: ", error);
          setSearchResult([]);
        } finally {
          setSearchStatus("idle");
        }
      }else{
        setSearchStatus("idle");
      }
    },
    [chatId, user?.businessId]
  );

  // Debounce the search to prevent excessive API calls.
  const debouncedSearch = useMemo(() => debounce(performSearch, 2000), [performSearch]);

  useEffect(() => {
    const trimmedQuery = query.trim();
    setSearchStatus("pending");
    debouncedSearch(trimmedQuery);
    return () => {
      debouncedSearch.cancel();
    };
  }, [query, debouncedSearch]);

  // Handle search input changes.
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.length) {
      setSearchResult([]);
    }
  }, []);

  // Hide dropdown when clicking outside.
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (divRef.current && !divRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setShowDropdown(false);
        setSearchResult([]);
        setQuery("");
      }
    };
    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  // Clear the search when the location changes.
  useEffect(() => {
    setQuery("");
    setSearchResult([]);
  }, [location]);

  return (
    <div ref={divRef} className={`position-relative w-100 ${Styles.SearchParent}`}>
      <div className={Styles.DirectChatSearchMain}>
        <button className={Styles.SearchedIcon}>
          <FaSearch />
        </button>
        <div className={Styles.ChatSearchInput}>
          <input
            type="search"
            placeholder="Search..."
            value={query}
            onChange={handleInputChange}
            onFocus={() => setShowDropdown(true)}
          />
        </div>
        {searchStatus === "pending" && query.length > 0 && (
          <span className={Styles.loadingSpinner}>
            <ImSpinner8 />
          </span>
        )}
      </div>

      <div className={`position-absolute w-100 ${Styles.zifour}`}>
        {showDropdown && query.length > 0 && searchResult.length > 0 && (
          <ul className={Styles.DropdownBoxMain}>
            {searchResult.map((msg, index) => {
              const creator = userAssociations.find((u) => u._id === msg.senderId);
              const username = creator
                ? `${creator.firstName || ""} ${creator.lastName || ""}`.trim() || "Anonymous"
                : "Anonymous";
              return (
                <li
                  key={index}
                  className={Styles.SearchedMessageMainWrapper}
                  onClick={() => {
                    onPressSearchMessage(msg);
                    setShowDropdown(false);
                    setSearchResult([]);
                    setQuery("");
                  }}
                >
                  <div className="d-flex justify-content-between w-100">
                    <div className={Styles.SearchedMessageMainWrapper}>
                      <div>
                        <RenderAvatar
                          image={FileStorage?.userProfileGet(msg?.businessId, msg?.createdBy)}
                          name={username}
                          varaint="round"
                          size="m-small"
                        />
                      </div>
                      <div>
                        <div className={Styles.SearchedMessageUserName}>{username}</div>
                        <div className={Styles.SearchedMessage}>{msg?.text?.slice(0, 50)?.split(new RegExp(`(${query})`, "gi"))?.map((part, i) => part?.toLowerCase() === query?.toLowerCase() ? (
                          <span className={Styles.SearchedMessageTexted} key={i}>
                            {part}
                          </span>
                        ) : (part))}
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 px-2 text-muted f14">
                      {formatMessageTime(msg?.createdAt)}
                    </div>
                  </div>
                </li>
              );
            })}

          </ul >
        )}

        {
          showDropdown && query.length >= 2 && searchResult.length === 0 && (
            <div className={Styles.DropdownBoxMain}>
              {searchStatus === "pending" ? (
                <>
                  {/* {[...Array(5)].map((_, idx) => (
                    <div key={idx} className="mt-3 mb-3 w-100">
                      <Skeleton height={20} />
                    </div>
                  ))} */}
                                  <SearchedMsgSkeleton />
                                  <SearchedMsgSkeleton />
                                  <SearchedMsgSkeleton />

                </>
              ) : 
            !searchResult?.length &&  <div className={Styles.NoResultFound}>No Search Results...</div>
              }
            </div>
          )
        }
      </div >
    </div >
  );
};

export default ChatSearchComponent;
