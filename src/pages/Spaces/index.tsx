import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "src/store";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { createQueryForChatList } from "src/business/Chat";
import Search from "src/components/common/Search";
import Heading from "src/components/common/Heading";
import { Col, Row } from "react-bootstrap";
import SpaceCard from "src/components/SpaceCard";
import { FaChevronDown } from "react-icons/fa";
import PaginationComponent from "src/components/Pagination";
import Styles from './styles.module.scss';
import uniq from "lodash/uniq";
import { useFireStore } from "src/hooks/useFirestore";
import { useAuth } from "src/hooks/useAuth";

const Spaces = () => {
  const navigate = useNavigate();
    const { user } = useAuth();
  const { realtimeGroupListHandler } = useInboxChat();
  const { fireStore, collection, query, where, orderBy, startAfter, limit } = useFireStore();
  const { groupChats, status } = useAppSelector((state) => state.inboxChat);
  const [hasMoreGroupItems, setHasMoreGroupItems] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const attachFirebaseRealTimeListenerForGroups = async (lastDocument = null) => {
    let queries = await createQueryForChatList(collection, fireStore, query, where, orderBy, limit, lastDocument, startAfter, user?._id, "workspace");
    await realtimeGroupListHandler("chat", queries, setHasMoreGroupItems);
  };

  useEffect(() => {
    attachFirebaseRealTimeListenerForGroups();
  }, []);

  const handleLimitChange = (limit) => {
    // Update logic here as needed for handling pagination limit changes
  };

  return (
    <div>
      <Heading label="Spaces" variant="heading1" customClasses="f40 graphik-medium mt-3" />
      <div className="ml-auto" style={{ width: "30%" }}>
        <Search placeholder="Search" icon={true} variant="search1" iconColor="primary" />
      </div>
      <hr className="mt-4" />
      <div className={"dflexCenter justify-content-end c-primary my-2 me-3"}>
        <p className="graphik-medium f18">Items Per Page</p>
        <div className={Styles.customDropdownContainer}>
          <div className={`${Styles.customDropdown} mx-3`} onClick={() => setIsOpen(!isOpen)}>
            <span className="f14 c-black graphik-reg">10</span>
            <FaChevronDown className="graphik-reg c-black f14 ms-2" />
          </div>
          {isOpen && (
            <ul className={`graphik-medium ${Styles.dropdownMenuItemsPerPage}`}>
              {[10, 15, 20].map((limit) => (
                <li key={limit} onClick={() => handleLimitChange(limit)} className={`mt-1 ${Styles.dropdownItem}`}>
                  {limit}
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="ms-1 graphik-medium f18">1-6 of {groupChats.length} items</p>
      </div>

      {/* <InfiniteScroll
        dataLength={groupChats?.length}
        next={() => {
          const lastInboxDocument = groupChats[groupChats.length - 1];
          attachFirebaseRealTimeListenerForGroups(lastInboxDocument?.updatedAt);
        }}
        hasMore={hasMoreGroupItems}
        height={650}
        loader={status === "pending" ? <div className="text-center mt-5">Loading...</div> : null}
      > */}
      <Row className="p-0 m-0">
        {status !== "pending" && groupChats?.length > 0 ? (
          groupChats?.map((group, index) => group?.subSpaces?.length > 0 ? (group?.subSpaces?.map((space) => (
            <Col key={space?.subSpaceId} className="my-2" md={6}>
              <SpaceCard
                key={index + 1}
                spaceImage={group?.workspaceId?.photoUri}
                spaceTitle={space?.subSpaceName}
                id={space?.subSpaceId}
                description={group?.workspaceId?.description}
                lastMessage={space?.lastSentMessage}
                participants={uniq(space?.membersId)}
                businessId={group?.businessId}
                startDate={group?.updatedAt}
                onClick={(event, unReadMessageCount) =>
                  navigate(`/messages/group/${space?.subSpaceId}`, {
                    state: {
                      info: "subSpaceChat",
                      workspaceId: group?.workspaceId?._id,
                      unReadMessageCount,
                      documentWorkspaceId: group?.id,
                    },
                  })
                }
              />
            </Col>
          ))
          ) : null)
        ) : status !== "pending" && groupChats?.length < 0 ? <div className="text-center w-100 mt-5 mx-auto">No Subspace Yet ! Try Creating...</div>
          : <div className="text-center w-100 mt-5 mx-auto">Loading...</div>
        }
      </Row>

      <div style={{ float: 'right' }}>
        <PaginationComponent
          currentPage={currentPage}
          limit={6}
          setCurrentPage={setCurrentPage}
          total={groupChats.length}
        />
      </div>
    </div>
  );
};

export default Spaces;
