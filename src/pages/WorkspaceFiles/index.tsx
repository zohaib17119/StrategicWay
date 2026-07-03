import React, { Suspense, useCallback, useEffect, useRef } from "react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Search from "../../components/common/Search";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/WorkspaceDetailLoader";
import FoldersLoader from "src/components/SkeltonLoaders/WorkspaceFolderLoader";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Dropdown from "react-bootstrap/Dropdown";
import { GoUpload } from "react-icons/go";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { AiOutlineStar } from "react-icons/ai";
import { IoMdArrowBack } from "react-icons/io";
import CreateGapAnalysisModal from "src/components/CreateGapAnalysisModal";
import Styles from "./styles.module.scss"
// Modal
import WorkspaceJoinModal from "src/components/Workspace/JoinModal";
import WorkspaceUploadModal from "src/components/Modals/WorkspaceUploadModal";
import WorkspaceRenameFolderModal from "src/components/Modals/WorkspaceRenameFolder&FileModal";

import { HiMiniCog6Tooth } from "react-icons/hi2";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import { handleFavouriteFiles } from "src/business/Workspace";
import { CustomMenuProps, CustomToggleProps } from "src/types/workspace";
import { useCustomEvent } from "@100mslive/react-sdk";
import { useDispatch } from "react-redux";
import { handleSetWorkspaceFolder } from "src/store/apps/workspace";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import FavoriteSection from "./FavoriteSection";
import FolderSection from "./FolderSection";
import { GetFileType } from "src/utils/FileExtensionChecker";
import { FaPlus } from "react-icons/fa6";
import { useFireStore } from "src/hooks/useFirestore";
import { use100Ms } from "src/hooks/use100Ms";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import WorkspacePollCard from "src/components/Workspace/Card";
import { useAuth } from "src/hooks/useAuth";

import Button from 'src/components/common/Button'

const index = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { LocalPeer } = use100Ms()
  const { addDataInFireStore, updateDataInFireStore } = useFireStore();
  const { createWorkspaceFolder, getWorkspaceById, deleteWorkspaceFolder, updateWorkspaceFolder, updateWorkspace, uploadFileAndGetData, getAllPollsByWorkspaceId } = useWorkspace();
  // @ts-ignore
  const { permission, user } = useAuth();


  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const workspaceFolders = useAppSelector((state: RootState) => state.Workspace.workspaceFolders);
  const foldersStatus = useAppSelector((state: RootState) => state.Workspace.foldersStatus);
  const folderPolls = useAppSelector((state: RootState) => state.Workspace.folderPolls);

  const workspace_id = params.get("id");
  const searchParam = params.get("search");
  const [uploadedFile, setUploadedFile] = useState<any>({});
  const [ResultImg, setResultImg] = useState(null);
  const [NewFolderName, setNewFolderName] = useState("");
  const [RenameFolderModal, setRenameFolderModal] = useState(false);
  const [RenameFolderName, setRenameFolderName] = useState("");
  const [SelectedFolderId, setSelectedFolderId] = useState("");
  const [FolderList, setFolderList] = useState([]);
  // Sort
  const [sortClicked, setSortClicked] = useState(false);
  const [sortOption, setSortOption] = useState('');
  // Filter
  const [SelectedFolderForFilter, setSelectedFolderForFilter] = useState("");
  const [FilterClicked, setFilterClicked] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedFilterOption, setSelectedFilterOption] = useState({
    text: "All",
  });
  type PreviewItem = { name: string; icon: string; file: File };
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [resultImgs, setResultImgs] = useState<PreviewItem[]>([]);

  // Favorite Workspace File List
  const [favoriteFilesList, setfavoriteFilesList] = useState([]);

  // Workspace File Filters
  const [WorkspaceFilter, setWorkspaceFilters] = useState([])

  // Modals States
  const [workspaceSettingModal, setWorkspaceSettingModal] = useState(false)
  const [createTemplateModal, setCreateTemplateModal] = useState(false)
  const [createNewFolderModal, setCreateNewFolderModal] = useState(false)
  const [updateFileNameStatus, setUpdateFileNameStatus] = useState(false)

  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] = useState(false);
  const [deleteFolderId, setDeleteFolderId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [folderLoading, setFolderLoading] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const [deleteFolderStatus, setDeleteFolderStatus] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParam && searchParam.trim().length > 0 ? searchParam : "");
  const [selectedPoll, setSelectedPoll] = useState("");
  const [previousFolderName, setPreviousFolderName] = useState("");

  // ref
  const isFetched = useRef(false)
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (!workspaceFolders?.length) return
    isFetched.current = true

    return () => {
      isFetched.current = false
    }
  }, [workspaceFolders])

  //Folder functionalities start
  const createFolderEvent = useCallback(
    (newFolder) => {
      //adding files key to keep data consistent
      dispatch(
        handleSetWorkspaceFolder([
          { ...newFolder, files: [] },
          ...workspaceFolders,
        ])
      );
    },
    [workspaceFolders]
  );

  const deleteFolderEvent = useCallback(
    (deletedFolderId) => {
      let folders = [...workspaceFolders];
      let filteredFilters = folders.filter(
        (folder) => folder._id !== deletedFolderId
      );
      dispatch(handleSetWorkspaceFolder(filteredFilters));
    },
    [workspaceFolders]
  );

  const renameFolderEvent = useCallback(
    (renamedFolder) => {
      let folders = [...workspaceFolders];
      let folderIndex = folders.findIndex(
        (folder) => folder._id === renamedFolder._id
      );
      folders[folderIndex] = renamedFolder;
      dispatch(handleSetWorkspaceFolder(folders));
    },
    [workspaceFolders]
  );

  // Real-time poll creation event handler
  const createPollEvent = useCallback(() => {
    getAllPollsByWorkspaceId({ id: workspace_id })
  },
    [folderPolls]
  );

  useCustomEvent({
    type: "CREATE_POLL",
    onEvent: createPollEvent,
  });

  const { sendEvent: handleCreateFolderEvent } = useCustomEvent({
    type: "CREATE_FOLDER",
    onEvent: createFolderEvent,
  });

  const { sendEvent: handleDeleteFolderEvent } = useCustomEvent({
    type: "DELETE_FOLDER",
    onEvent: deleteFolderEvent,
  });

  const { sendEvent: handleRenameFolderEvent } = useCustomEvent({
    type: "RENAME_FOLDER",
    onEvent: renameFolderEvent,
  });


 const createNewFolder = async () => {
  setFolderLoading(true);

  let uploadedMeta: any[] = [];
  if (uploadedFiles.length) {
    const results = await Promise.all(
      uploadedFiles.map((file) => uploadFileAndGetData({ file }))
    );
    uploadedMeta = results.filter(Boolean);
  }

  const {
    payload: { data },
  } = await createWorkspaceFolder({
    name: NewFolderName,
    workspaceId: workspace_id,
    files: uploadedMeta.length ? uploadedMeta : [],
  });

  if (data) {
    handleCreateFolderEvent(data);

    if (data?.files?.length) {
      for await (const file of data?.files) {
        if (file) {
          handleaddFileEvent(file);
          let workspaceMembersId =
            workspace?.workspacesession?.participants?.map((user) => user?._id) ||
            [];
          let firebasePayload = {
            admins: [user?._id],
            businessId: user?.businessId,
            id: null,
            createdBy: user?._id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            lastSentMessage: "",
            members: null,
            membersId: [...workspaceMembersId, ...[user?._id]],
            type: "file",
            chatName: workspace?.name,
            workspaceId: workspace_id,
            fileId: file?._id,
            resourceGroupId: "",
          };
          let result = await addDataInFireStore(firebasePayload, "chat");
          if (result && result?.id) {
            let firebaseUploadPayload = {
              ...firebasePayload,
              id: result?.id,
            };
            await updateDataInFireStore(
              result?.id,
              firebaseUploadPayload,
              "chat"
            );
          }
        }
      }
    }

    setCreateNewFolderModal(false);
    setUploadedFiles([]);
    setResultImgs([]);
  }

  setFolderLoading(false);
};


  const handleDeleteFolder = async (folderId) => {
    const folderToDelete = workspaceFolders?.find((folder) => folder._id === folderId);
    const folderName = folderToDelete?.name || "";
    try {
      setDeleteFolderStatus(true);
      const { payload: { data }, } = await deleteWorkspaceFolder(folderId);
      if (data) {
        handleDeleteFolderEvent(data._id);
      }
    } catch (error) {
      console.error("Folder deletion failed:", error);
    } finally {
      setDeleteFolderStatus(false);
      setToggleConfirmationTrashPopup(false);
      setDeleteFolderId(null);
    }
  };
  //Folder functionalities end

  //File event start
  const addFileEvent = useCallback(
    (createdFile) => {
      let folders = [...workspaceFolders];
      let fileIndex = folders.findIndex(
        (folder) => folder._id === createdFile.folderId
      );
      folders[fileIndex] = {
        ...folders[fileIndex],
        files: [...folders[fileIndex].files, createdFile],
      };
      dispatch(handleSetWorkspaceFolder(folders));
    },
    [workspaceFolders]
  );

  const { sendEvent: handleaddFileEvent } = useCustomEvent({
    type: "ADD_FILE",
    onEvent: addFileEvent,
  });
  //File event start

  const handleFilter = (id: string) => {
    const selectedFolder = workspace?.folders.filter((obj) => obj._id === id);
    const otherFolders = workspace?.folders.filter((obj) => obj._id !== id);
    const filteredArray = [...selectedFolder, ...otherFolders];
    setSelectedFolderForFilter(id);
    setFolderList(filteredArray);
  };

  // Rename Folder
  const renameFolderAction = async () => {
    try {
      setUpdateFileNameStatus(true);
      const { payload: { data }, } = await updateWorkspaceFolder(SelectedFolderId, { name: RenameFolderName, });
      if (data) {
        handleRenameFolderEvent(data);
        setRenameFolderModal(false);
      }
    } catch (error) {
      console.error("Folder rename failed:", error);
    } finally {
      setUpdateFileNameStatus(false)
    }

  };

  const handleRenameFolder = (folder_id: string, folder_name: string) => {
    setRenameFolderName(folder_name);
    setSelectedFolderId(folder_id);
    setRenameFolderModal(true);
    setPreviousFolderName(folder_name);

  };

  useEffect(() => {
    if (workspaceFolders?.length) {
      let favFiles = handleFavouriteFiles(workspaceFolders);
      setfavoriteFilesList(favFiles);
      setWorkspaceFilters([
        {
          text: "All",
        },
        {
          icon: <AiOutlineStar style={{ height: "13px", width: "13px" }} />,
          text: 'Favourites',
        },
        ...workspaceFolders.map((folder) => {
          return {
            _id: folder._id,
            text: folder.name,
          };
        }),
      ])
    }
  }, [workspaceFolders])

  useEffect(() => {
    const fetchData = async () => {
      if (!sortOption) return;
      setLoading(true);
      await getWorkspaceById(workspace_id, { sortBy: sortOption });
      setLoading(false);
    };
    fetchData();
  }, [sortOption]);


  useEffect(() => {
    if (!uploadedFile?.name) return;
    const extension = uploadedFile?.name?.split(".")?.pop();
    setResultImg(GetFileType(extension, URL.createObjectURL(uploadedFile)));
  }, [uploadedFile]);

  const FetchWorkSpace = async () => {
    setLoading(true)
    const response = await getWorkspaceById(workspace_id, { sortBy: sortOption, searchText: searchTerm || "" });
    if (!response?.payload?.data?.folders?.length) {
      if (searchTerm) {
        setNoResults(true);
      } else {
        // This is the case: No initial data
        setNoResults(false);
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    // If it's the first render and searchTerm is empty, skip the fetch
    if (isInitialMount.current && !searchTerm) {
      isInitialMount.current = false;
      return;
    }

    // From the second render onwards, or if searchTerm was not empty initially, run the fetch
    isInitialMount.current = false;
    const delay = setTimeout(() => {
      FetchWorkSpace();
    }, 1000);

    return () => clearTimeout(delay);
  }, [searchTerm]);

  useEffect(() => {
    if (!LocalPeer?.roleName || !workspace?._id) return

    const { roleName } = LocalPeer
    const { _id, status } = workspace

    // If the workspace is UPCOMING and the local peer isn't host,
    // or if the workspace is ARCHIVE, set it to ACTIVE.
    if (
      (roleName !== 'host' && status === 'UPCOMING') ||
      status === 'ARCHIVE'
    ) {
      updateWorkspace({ _id, status: 'ACTIVE' }, false)
    }
  }, [LocalPeer?.roleName, workspace?._id])

  useEffect(() => {
    if (!workspace_id) return
    getAllPollsByWorkspaceId({ id: workspace_id })
  }, [workspace_id])

  const CustomToggle = React.forwardRef(({ children, onClick }: CustomToggleProps, ref: React.Ref<HTMLAnchorElement>) => (
    <Button
      variant="filled"
      label={`Create New`}
      color="primary"
      size="medium"
      prefixicon={<FaPlus />}
      ref={ref}
      customClasses="folder_action_btn"
      onClick={(e: any) => {
        e.preventDefault();
        onClick(e);
      }}
    >
      {children}
    </Button>
  )
  );

  const CustomSortToggle = React.forwardRef(({ children, onClick }: CustomToggleProps, ref: React.Ref<HTMLAnchorElement>) => (
    <div
      className="d-flex align-items-center justify-content-space-between c-primary cursor-pointer"
      onClick={(e: any) => {
        e.preventDefault();
        setSortClicked(!sortClicked);
        onClick(e);
      }}
    >
      <span className={`f16`}>Sort</span>
      <span className="mx-1">
        {sortClicked ? <FiChevronUp /> : <FiChevronDown />}{" "}
      </span>
    </div>
  )
  );

  const CustomMenu = React.forwardRef(({ style, className, labeledBy }: CustomMenuProps, ref: React.Ref<HTMLDivElement>) => {
    return (
      <div style={{ position: 'absolute', top: '60px', left: '0' }}>
        <div
          ref={ref}
          style={style}
          className={className}
          aria-labelledby={labeledBy}
        >

          <Dropdown.Item onClick={() => {
            setCreateNewFolderModal(true)
            setUploadedFile({})
          }}>
            New Folder
          </Dropdown.Item>
          <Dropdown.Item onClick={() => navigate(`/workspacesfile/createpoll?workspace_id=${workspace_id}`)}>
            New Poll
          </Dropdown.Item>
          <Dropdown.Item onClick={() => navigate(`/workspacesfile/agenda?id=${workspace_id}`)}>
            New Document
          </Dropdown.Item>
          {/* <Dropdown.Item onClick={() => setCreateTemplateModal(true)}>
            Choose from Template
          </Dropdown.Item> */}
          <CreateGapAnalysisModal show={createTemplateModal} setShow={setCreateTemplateModal} />
        </div>
      </div>
    );
  }
  );


  const handleFilterSelection = (folder) => {
    // just select which filter is selected for conditional rendering ahead.
    setSelectedFilterOption(folder);

    // if folder is selected, then filter the files of that folder
    if (folder?._id) {
      const findFolder = workspaceFolders.find(el => el._id === folder._id);
      if (findFolder) {
        setSelectedFolder(findFolder);
      }
    } else {
      setSelectedFolder(null);
    }
  };
  const toggleConfirmationPopup = (id: any) => {
    setDeleteFolderId(id)
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };

  const proceedFolderInTrash = () => {
    handleDeleteFolder(deleteFolderId)
  };
  return (
    <>
      <SkeletonLoading loaded={(foldersStatus === "pending" && !isFetched.current) ? false : true} loader={<PageSkeletonLoader />}>
        <div className={Styles.WorkspaceMainWrapper}>
          <Button
            label="Back to workspaces"
            size="medium"
            variant="outlined"
            icon={<IoMdArrowBack />}
            iconLocation="before"
            onClick={() => { navigate("/campaign/workspace-list") }}
          />

          <div className={Styles.WorkspaceInfoMainWrapper}>
            <WorkspaceHeader />
          </div>

          <div className={Styles.WorkspaceActionsMainWrapper} >
            <div className={Styles.TopButtonsMainWrapper} >
              <Button
                variant="filled"
                label={`Upload Files`}
                disable={LocalPeer?.roleName === "listener"}
                prefixicon={<GoUpload />}
                color="secondary"
                size="medium"
                customClasses="folder_action_btn"
                onClick={() => navigate(`/workspacesfile/workspacefilesUpload?workspace_id=${workspace?._id}`)}
              />

              <Dropdown className={LocalPeer?.roleName === "listener" ? Styles.DisabledDropdown : ""}>
                <Dropdown.Toggle as={CustomToggle} variant="transparent" id="dropdown-create-folder"></Dropdown.Toggle>
                <Dropdown.Menu as={CustomMenu} className="dropdown-menu-custom-width"></Dropdown.Menu>
              </Dropdown>

            </div>

            <div className={Styles.TopButtonsMainWrapper}>
              <div className={Styles.SearchWrapper} >
                <Search
                  icon={true}
                  placeholder="Search assets"
                  variant="search1"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  buttonFunc={() => { }}
                />
              </div>
              <div className={Styles.SettingIcon} onClick={() => setWorkspaceSettingModal(true)}>
                <HiMiniCog6Tooth />
              </div>
            </div>
          </div>

          <div>

            {!loading && !workspaceFolders?.length && !folderPolls?.length && !noResults
              || noResults && !workspaceFolders?.length && !folderPolls?.length && !loading
              ?
              null
              :
              <div className={Styles.FiltersMainWrapper}>
                <div className={Styles.FilterMain} onClick={() => setFilterClicked(!FilterClicked)}>
                  <div>Filter</div>
                  <div>{FilterClicked ? <FiChevronUp /> : <FiChevronDown />}
                  </div>
                </div>
                <Dropdown>
                  <Dropdown.Toggle as={CustomSortToggle} />
                  <Dropdown.Menu onClick={(e) => setSortClicked(false)} align="end">
                    <Dropdown.Item onClick={() => setSortOption('desc')} >Newest</Dropdown.Item>
                    <Dropdown.Item onClick={() => setSortOption('asc')} >Oldest</Dropdown.Item>
                    <Dropdown.Item onClick={() => setSortOption('a-z')} >Name (A-Z)</Dropdown.Item>
                    <Dropdown.Item onClick={() => setSortOption('z-a')} >Name (Z-A)</Dropdown.Item>
                    <Dropdown.Item >Size</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            }


            {FilterClicked && (
              <div className={Styles.FilterChipMainWrapper} >
                {WorkspaceFilter?.map((option, index) => (
                  <span className={`${Styles.FilterChip} ${selectedFilterOption === option ? Styles.Active : null}`} onClick={() => handleFilterSelection(option)} key={index}  >
                    {option?.icon ?
                      <div className={Styles.FilterChipNameMain}>
                        <div>{option.icon}</div>
                        <div>{favoriteFilesList?.length}</div>
                      </div>
                      : <div className={Styles.FilterChipNameMain}>{option.text}</div>}
                  </span>
                ))}
              </div>
            )}

            {!loading && !workspaceFolders?.length && !noResults && !folderPolls?.length ?
              <div className="mt-5">
                <strong className="d-block text-center">No Folders or Files Found</strong>
                <p className="text-center">Start by creating a folder and adding files to your workspace.</p>
              </div> :
              null
            }

            {noResults && !workspaceFolders?.length && !loading && (
              <p className={Styles.NotFoundMsg}>No Result Found!</p>
            )}

            <div className={Styles.WorkspaceFoldersMainWrapper}>
              <SkeletonLoading loaded={!loading} loader={<FoldersLoader />}>

                {selectedFilterOption?.text === "Favourites" && <FavoriteSection favoriteFiles={favoriteFilesList} workspace_id={workspace_id} />}
                <FolderSection
                  selectedFolder={selectedFolder}
                  handleRenameFolder={handleRenameFolder}
                  toggleConfirmationPopup={toggleConfirmationPopup}
                  workspace_id={workspace_id}
                  workspaceFolders={workspaceFolders}
                  selectedFilterOption={selectedFilterOption}
                  favoriteFiles={favoriteFilesList}
                  toggleConfirmationTrashPopup={toggleConfirmationTrashPopup}
                  setToggleConfirmationTrashPopup={setToggleConfirmationTrashPopup}
                  proceedFolderInTrash={proceedFolderInTrash}
                  deleteFolderStatus={deleteFolderStatus}
                />
                {selectedFilterOption?.text !== "Favourites" && folderPolls?.length > 0 && (
                  <div>
                    <div className={Styles.PollsHeading}>Polls</div>
                    <div className={`${Styles.FolderSliderMain} workspaceFoldersBottomScroll`}>
                      <Swiper
                        modules={[Navigation, Pagination, Scrollbar, A11y]}
                        spaceBetween={5}
                        breakpoints={{
                          1800: { slidesPerView: 3 },
                          1600: { slidesPerView: 3 },
                          1024: { slidesPerView: 3 },
                          700: { slidesPerView: 2 },
                        }}
                        navigation
                        scrollbar={{ draggable: true }}
                        className="WorkspaceFolderSwiper"
                      >
                        {folderPolls.map((poll) => (
                          <SwiperSlide key={poll?._id}>
                            <div className="poll-card" key={poll._id}>
                              <WorkspacePollCard pollData={poll} />
                              <div className={`${poll?.isEnded ? "ended" : "notEnded"}`}>Ended</div>
                            </div>
                          </SwiperSlide>
                        ))}

                      </Swiper>
                    </div>
                  </div>
                )}
              </SkeletonLoading>
            </div>
          </div>
          <Suspense>
            <WorkspaceJoinModal show={workspaceSettingModal} setShow={setWorkspaceSettingModal} handleClick={() => setWorkspaceSettingModal(false)} />
            <WorkspaceUploadModal
              show={createNewFolderModal}
              onHide={() => setCreateNewFolderModal(false)}
              setNewFolderName={setNewFolderName}
              newFolderName={NewFolderName}
              uploadedFiles={uploadedFiles}
              setUploadedFiles={setUploadedFiles}
              resultImgs={resultImgs}
              setResultImgs={setResultImgs}
              createNewFolder={createNewFolder}
              folderLoading={folderLoading}
            />
            <WorkspaceRenameFolderModal fieldPlaceholder={"Folder"} buttonLabel={"Rename Folder"} show={RenameFolderModal} onHide={() => setRenameFolderModal(false)} RenameFolderName={RenameFolderName} setRenameFolderName={setRenameFolderName} renameFolderAction={renameFolderAction} updateFileNameStatus={updateFileNameStatus} />
          </Suspense>
        </div >
      </SkeletonLoading >
    </>
  );
};

export default index;
