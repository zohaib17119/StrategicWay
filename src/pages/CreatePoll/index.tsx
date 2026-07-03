import React, { useCallback, useEffect, useRef, useState } from "react";
import "./WorkspacePoll.css";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import WorkspacePollCard from "src/components/Workspace/Card";
import { CustomToggleProps, IPoll } from "src/types/workspace";
import InfiniteScroll from "react-infinite-scroll-component";
import WorkspacePollCardLoader from "src/components/SkeltonLoaders/WorkspacePollCardLoader";
import Button from 'src/components/common/Button'
import WorkspaceSubHeader from "src/components/Workspace/SubHeader";
import { Dropdown } from "react-bootstrap";
import { RootState, useAppSelector } from "src/store";
import { IoChevronBackOutline } from "react-icons/io5";
import SkeletonLoading from "src/components/SkeletonLoading";
import PollsLoader from "src/components/SkeltonLoaders/PollsLoader";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { handleSetWorkspacePollFolder } from "src/store/apps/workspace";
import { useCustomEvent } from "@100mslive/react-sdk";
import { useAuth } from "src/hooks/useAuth";
const index = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const workspace_id = params.get("workspace_id");
  const {
    getPolls,
    PollEnded,
    updatePollAnswer,
  } = useWorkspace();
    const { permission, user } = useAuth();
  const pollIsEnded = useAppSelector((state) => state.Workspace.pollIsEnded);
  const polls = useAppSelector((state: RootState) => state.Workspace.polls);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const folderPolls = useAppSelector((state: RootState) => state.Workspace.folderPolls);

  const [selectedPoll, setSelectedPoll] = useState("");
  const [showCreatePollBtn, setShowCreatePollBtn] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [items, setItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [FilterClicked, setFilterClicked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  const isInitialMount = useRef(true);
  let redirect = `/workspacesfile/workspacefiles?id=${workspace?._id}`

  const CustomFilterToggle = React.forwardRef(
    (
      { children, onClick }: CustomToggleProps,
      ref: React.Ref<HTMLAnchorElement>
    ) => (
      <div
        className="d-flex align-items-center justify-content-space-between c-primary cursor-pointer"
        onClick={(e: any) => {
          e.preventDefault();
          setFilterClicked(!FilterClicked);
          onClick(e);
        }}
      >
        <span className={`f20 me-4 graphik-medium`}>Filter</span>

      </div>
    )
  );

  const verifyHostRole = () => {
    if (workspace && workspace?.host && workspace?.host === user._id) {
      setShowCreatePollBtn(true);
    } else if (workspace.workspacesession) {
      const session = workspace.workspacesession;

      // Get into participants array and find your user id to get role
      if (session.participants?.length) {
        const index = session.participants.findIndex(
          (participant) => participant._id === user._id
        );

        if (index > -1) {
          const role: string = session.participants[index].participantType;
          //  Check if the role is host, contributor or co-host, then show create poll button.
          if (
            role === "host" ||
            role === "contributors" ||
            role === "coHosts"
          ) {
            setShowCreatePollBtn(true);
          }
        }
      }
    }
  };
  const fetchPolls = async (fetchNew = false) => {
    setLoading(true);
    const {
      payload: {
        data: { result },
      },
    } = await getPolls({
      workspaceId: workspace_id,
      page: fetchNew ? 1 : currentPage,
      limit: 8,
      searchText,
    });

    if (fetchNew) {
      setItems(result);
    } else {
      if (!result.length) setHasMore(false);
      setItems((prevItems) => [...prevItems, ...result]);
      setCurrentPage((prevPage) => prevPage + 1);
    }
    setLoading(false);
  };


  const handleClose = () => {
    setSelectedPoll("");
  };

  const showPoll = (id: string) => {
    const poll = polls.find((poll: IPoll) => poll._id === id);
    if (poll) {
      setSelectedPoll(id);
      navigate(
        `/workspacesfile/workspacepoll/${id}?workspace_id=${workspace_id}`
      );
    }
  };

  // Real-time poll update event handler
  const handlePollUpdate = useCallback(() => {
    fetchPolls(true);
  }, [workspace_id]);

  useCustomEvent({
    type: "UPDATE_POLL_DATA",
    onEvent: handlePollUpdate,
  });

  useCustomEvent({
    type: "POLL_ENDED_OR_REOPENED",
    onEvent: handlePollUpdate,
  });

  useEffect(() => {
    if (workspace) verifyHostRole();
  }, [workspace]);

  useEffect(() => {
    fetchPolls();
    verifyHostRole();
  }, []);

  useEffect(() => {
    if (status === "success") {
      setHasMore(false)
    }
  }, [getPolls]);

  // Real-time poll creation event handler
  const createPollEvent = useCallback(() => {
    fetchPolls(true);
  },
    [folderPolls]
  );

  useCustomEvent({
    type: "CREATE_POLL",
    onEvent: createPollEvent,
  });

  useEffect(() => {
    // If it's the first render and searchTerm is empty, skip the fetch
    if (isInitialMount.current && !searchText) {
      isInitialMount.current = false;
      return;
    }

    // From the second render onwards, or if searchTerm was not empty initially, run the fetch
    isInitialMount.current = false;
    const delay = setTimeout(() => {
      fetchPolls(true);
    }, 1000);

    return () => clearTimeout(delay);
  }, [searchText]);
  return (
    <>
      <header>
        <div className="mt-3">
          <WorkspaceHeader />
        </div>
        <WorkspaceSubHeader searchLabel="Search polls" setSearchText={setSearchText} />
        <div className="dflexCenter justify-content-between mt-3 workSpacePrevHeader">
          <h2 className="graphik-medium f28 mt-4">Polls</h2>
          <p className="graphik-medium backToFiles c-primary cursor-pointer " onClick={() => navigate(`/workspacesfile/workspacefiles?id=${workspace_id}`)}>
            <IoChevronBackOutline /> <span>Back to Files</span>
          </p>
        </div>
      </header>
      <div className="workspace_poll_main">
        <div className="workspace_poll">
          <div className="workspace_poll_inner">
            <div className="wrkspc_pl_ch">
              <section className="d-flex align-items-center mt-1">
                {showCreatePollBtn ? (
                  <Link
                    to={`/workspacesfile/createpoll?workspace_id=${workspace_id}`}
                  >
                    <button className="poll_button px-0 me-4">
                      + Create New Poll
                    </button>
                  </Link>
                ) : (
                  false
                )}

                {/* <Dropdown className={`filterPollsDropdown`} align="end">
                  <Dropdown.Toggle as={CustomFilterToggle} />
                  <Dropdown.Menu
                    align="end"
                    onClick={(e) => {
                      setFilterClicked(false);
                    }}
                    className="shadow border border-0 rounded-3"
                  >
                    <Dropdown.Item href="#/action-1">Created by me</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">Active</Dropdown.Item>
                    <Dropdown.Item href="#/action-3">
                      Complete
                    </Dropdown.Item>

                  </Dropdown.Menu>
                </Dropdown> */}
              </section>

              <div className="mt-4">
                <div className="d-flex flex-wrap ">
                  <SkeletonLoading
                    loaded={!loading}
                    loader={<PollsLoader />}>
                    {items?.length
                      ? (items?.map((poll) => {
                        return (
                          <div key={poll._id}>
                            <div
                              onClick={() => showPoll(poll._id)}
                              className="d-flex flex-column me-2"
                            >
                              <div className="poll-card">
                                <WorkspacePollCard
                                  pollData={poll}
                                  width="292px"
                                  height="203px"
                                  fetchPolls={fetchPolls}
                                />
                                <div className={`${poll?.isEnded ? "ended" : "notEnded"}`}>Ended</div>
                              </div>
                            </div>
                          </div>
                        );
                      })
                      ) : (
                        <div className="mx-auto f19">No Poll Found!</div>
                      )}
                  </SkeletonLoading>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default index;