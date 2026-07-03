import React, { useCallback, useEffect, useRef } from "react";
import "./WorkspaceFiles.css";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Search from "../../components/common/Search";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/WorkspaceDetailLoader";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Dropdown from "react-bootstrap/Dropdown";
import { GoUpload } from "react-icons/go";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { AiOutlineStar } from "react-icons/ai";
import { IoMdArrowBack } from "react-icons/io";
import CreateGapAnalysisModal from "src/components/CreateGapAnalysisModal";
const pdfIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png'
import Styles from "./styles.module.scss"

// Modal
import WorkspaceJoinModal from "src/components/Workspace/JoinModal";
import WorkspaceUploadModal from "src/components/Modals/WorkspaceUploadModal";
import WorkspaceRenameFolderModal from "src/components/Modals/WorkspaceRenameFolder&FileModal";

import { audioTypes, videoTypes, sheetsTypes, imageTypes, pdfTypes } from "src/utils/fileextenions";

// FILE ICONS IMPORT
const sheetIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const mp4Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png";
const mp3Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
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
import { useFireStore } from "src/hooks/useFirestore";
import CreateSportsPlayFileModal from "src/components/Workspace/CreateSportsPlayFileModal";
import { useAuth } from "src/hooks/useAuth";
import { FaPlus } from "react-icons/fa";
import Button from 'src/components/common/Button'

const index = () => {
  const { createWorkspaceFolder, getWorkspaceById, deleteWorkspaceFolder, updateWorkspaceFolder, uploadFileAndGetData } = useWorkspace();
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const workspaceFolders = useAppSelector((state: RootState) => state.Workspace.workspaceFolders);
  const foldersStatus = useAppSelector((state: RootState) => state.Workspace.foldersStatus);
  const dispatch = useDispatch<AppDispatch>();
    const { user } = useAuth();
  const { addDataInFireStore, updateDataInFireStore } = useFireStore();
  const [workspaceSettingModal, setWorkspaceSettingModal] = useState(false)
  const [createNewFolderModal, setCreateNewFolderModal] = useState(false)
  const [updateFileNameStatus, setUpdateFileNameStatus] = useState(false)

  const workspaceHeaderRef = useRef(null);
  const [PageHeaderHeight, setPageHeaderHeight] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<any>({});
  const [ResultImg, setResultImg] = useState(null);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [NewFolderName, setNewFolderName] = useState("");
  const [RenameFolderModal, setRenameFolderModal] = useState(false);
  const [RenameFolderName, setRenameFolderName] = useState("");
  const [SelectedFolderId, setSelectedFolderId] = useState("");
  const [FolderList, setFolderList] = useState([]);
  const [favoriteFiles, setFavFilesList] = useState([]);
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
  const [filterOptions, setFilterOptions] = useState([
    {
      text: "All",
    },
    {
      icon: <AiOutlineStar style={{ height: "13px", width: "13px" }} />,
      text: 'Favourites',
      favorite: true,
    },
  ]);
  const [showCreateFileModal, setCreateFileModal] = useState(false);
  const [canvasType, setCanvasType] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleteFolderStatus, setDeleteFolderStatus] = useState(false);
  const [showGapModal, setShowGapModal] = useState(false);
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  const workspace_id = params.get("id");
  const [folderLoading, setFolderLoading] = useState(false);

  // ref
  const isFetched = useRef(false)
  const inputRef = useRef(null);
  const timeoutRef = useRef();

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
    setFolderLoading(true)
    const file = uploadedFile;
    let urls

    //@ts-ignore
    if (file?.name) {
      //@ts-ignore
      urls = await uploadFileAndGetData({
        file,
      });
    }

    const { payload: { data } } = await createWorkspaceFolder({ name: NewFolderName, workspaceId: workspace_id,sports: workspace.sports, files: urls?.url ? [urls] : [] });

    if (data) {
      handleCreateFolderEvent(data);
      if (data?.files?.length) {
        for await (const file of data?.files) {
          if (file) {
            handleaddFileEvent(file);
            let workspaceMembersId = workspace?.workspacesession?.participants?.map(
              (user) => user?._id
            ) || [];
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
    }
    setFolderLoading(false)
  };

  const handleDeleteFolder = async (folderId) => {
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
      setUpdateFileNameStatus(false);
    }
  };

  const handleRenameFolder = (folder_id: string, folder_name: string) => {
    setRenameFolderName(folder_name);
    setSelectedFolderId(folder_id);
    setRenameFolderModal(true);
  };

  const setPageHeight = () => {
    const appTheme = JSON.parse(localStorage.getItem("appTheme"));
    const mainHeaderHeight = appTheme?.headerHeight || 120;
    setPageHeaderHeight(
      workspaceHeaderRef?.current?.offsetHeight + mainHeaderHeight + 20 // acting as bias, to make sure the page is scrollable
    );
  }

  useEffect(() => {
    if (!workspaceFolders?.length && FolderList.length) {
      setFavFilesList([]);
      return;
    }

    if (!workspaceFolders?.length) return;

    let favFiles = handleFavouriteFiles(workspaceFolders);

    setFavFilesList(favFiles);

    if (workspaceFolders?.length) {
      setFilterOptions([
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

  }, [workspaceFolders]);

  useEffect(() => {
    if (!FilterClicked) return
    setPageHeight()
  }, [FilterClicked]);

  useEffect(() => {
    if (!sortOption) return
    getWorkspaceById(workspace_id, { sortBy: sortOption });
  }, [sortOption]);

  useEffect(() => {
    // @ts-ignore
    if (!uploadedFile?.name) return;
    // @ts-ignore
    const file = uploadedFile.name.split(".");
    const extenion = file.pop();
    if (imageTypes?.includes(extenion)) {
      // @ts-ignore
      setResultImg(URL.createObjectURL(uploadedFile));
    } else if (audioTypes?.includes(extenion)) {
      setResultImg(mp3Icon);
    } else if (videoTypes?.includes(extenion)) {
      setResultImg(mp4Icon);
    } else if (sheetsTypes?.includes(extenion)) {
      setResultImg(sheetIcon);
    } else if (pdfTypes?.includes(extenion)) {
      setResultImg(pdfIcon);
    } else {
      setResultImg(docsIcon);
    }
  }, [uploadedFile]);

  const FetchWorkSpace = async (text: string) => {
    setLoading(true)
    await getWorkspaceById(workspace_id, { sortBy: sortOption, searchText: text || "" });
    setLoading(false)
  }
  const handleInputChange = () => {
    clearTimeout(timeoutRef.current);
    // @ts-ignore
    timeoutRef.current = setTimeout(() => {
      const value = inputRef.current.value;
      FetchWorkSpace(value)
    }, 500);
  };

  const handleHalfCourt = () => {
    setCreateFileModal(true);
    setCanvasType('half-court')
  }
  const handleFullCourt = () => {
    setCreateFileModal(true);
    setCanvasType('full-court')
  }
  const handleFields = () => {
    if (selectedSportsModule === "atlanta-braves") {
      navigate('/matchupfile/preview?file_id=66c747588b02c7d30a24b69c&workspace_id=66bd70f58b02c7d30adeeced')
    } else if (selectedSportsModule === "atlanta-falcons") {
      navigate('/matchupfile/preview-nfl?file_id=66c7406b8b02c7d30a24b00a&workspace_id=66c498768b02c7d30a230dea')
    }
  }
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

          <Dropdown.Item onClick={() => setCreateNewFolderModal(true)}>
            New Folder
          </Dropdown.Item>
          {
            (selectedSportsModule === "atlanta-braves" || selectedSportsModule === "atlanta-falcons") && (
              <Dropdown.Item onClick={handleFields}>
                New Field
              </Dropdown.Item>
            )
          }
          {selectedSportsModule === "washington-wizards" ? (
            <>
              <Dropdown.Item onClick={handleHalfCourt}>
                New Half Court
              </Dropdown.Item>
              <Dropdown.Item onClick={handleFullCourt}>
                New Full Court
              </Dropdown.Item>
            </>
          ) : null}
          {selectedSportsModule === "minnesota-timberwolves" ? (
            <>
              <Dropdown.Item onClick={handleHalfCourt}>
                New Half Court
              </Dropdown.Item>
              <Dropdown.Item onClick={handleFullCourt}>
                New Full Court
              </Dropdown.Item>
            </>
          ) : null}
          {selectedSportsModule === "la-clippers" ? (
            <>
              <Dropdown.Item onClick={handleHalfCourt}>
                New Half Court
              </Dropdown.Item>
              <Dropdown.Item onClick={handleFullCourt}>
                New Full Court
              </Dropdown.Item>
            </>
          ) : null}
          {/* <Dropdown.Item onClick={() => setCreateFileModal(true)}>
            Create Sports Play File
          {/* <Dropdown.Item onClick={handleOpenModal}>
            Choose from Template
          </Dropdown.Item> */ }
          <CreateGapAnalysisModal show={showGapModal} setShow={setShowGapModal} />
        </div>
      </div>
    );
  }
  );


  const handleFilterSelection = (folder) => {
    // just select which filter is selected for conditional rendering ahead.
    setSelectedFilterOption(folder);

    if (folder?._id) {
      const findFolder = workspaceFolders.find(el => el._id === folder._id);
      if (findFolder) {
        setSelectedFolder(findFolder);
      }
    } else {
      setSelectedFolder(null);
    }
  };

  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] = useState(false);
  const [deleteFolderId, setDeleteFolderId] = useState(null);

  const toggleConfirmationPopup = (id: any) => {
    setDeleteFolderId(id)
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };

  const proceedFolderInTrash = () => {
    handleDeleteFolder(deleteFolderId)
  };

  return (
    <>
      <SkeletonLoading
        loaded={(foldersStatus === "pending" && !isFetched.current) ? false : true}
        loader={<PageSkeletonLoader />}
      >
        <div className={Styles.WorkspaceMainWrapper}>
              {/* <div ref={workspaceHeaderRef}> */}
                <Button
                  label="Back to workspaces"
                  size="medium"
                  variant="outlined"
                  icon={<IoMdArrowBack />}
                  iconLocation="before"
                  onClick={() => navigate("/campaign/matchup-list")}
                />

                <div className={Styles.WorkspaceInfoMainWrapper}>
                  <WorkspaceHeader />
                </div>

                <div className={Styles.WorkspaceActionsMainWrapper} >
                  <div className={Styles.TopButtonsMainWrapper} >
                    <Button
                      variant="filled"
                      label={`Upload Files`}
                      prefixicon={<GoUpload />}
                      color="secondary"
                      size="medium"
                      customClasses="folder_action_btn"
                      onClick={() => navigate(`/matchupfile/matchupfilesUpload?workspace_id=${workspace?._id}&type=MATCHUP`)}
                    />
                    <Dropdown>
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
                        ref={inputRef}
                        onChange={handleInputChange}
                        buttonFunc={() => { }}
                      />
                    </div>
                    <div className={Styles.SettingIcon} onClick={() => setWorkspaceSettingModal(true)}>
                      <HiMiniCog6Tooth />
                    </div>
                  </div>
                </div>
                <div>
                  {workspaceFolders?.length ?
                    (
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
                    )
                    :
                    <div className="mt-5">
                      <strong className="d-block text-center">No Folders or Files Found</strong>
                      <p className="text-center">Start by creating a folder and adding files to your workspace.</p>
                    </div>
                  }

                  {FilterClicked && (
                    <div className="d-flex flex-wrap align-items-center">
                      {filterOptions.map((option, index) => (
                        <span
                          onClick={() => handleFilterSelection(option)}
                          key={index}
                          className={`d-flex cursor-pointer filter__chips align-items-center me-2
                          ${selectedFilterOption === option ? "active" : ""}`}
                        >
                          {option.icon ? (
                            <>
                              <span className="me-1">{option.icon}</span>
                              <span>{favoriteFiles?.length}</span>
                            </>
                          ) : <span>{option.text}</span>}
                        </span>
                      ))}
                    </div>
                  )}

                  {FilterClicked ? (
                    <div className="filter_section">
                      {workspace?.folders?.length
                        ? workspace?.folders?.map((folder) => {
                          return (
                            <button
                              key={folder?._id}
                              className={`filter_button ${SelectedFolderForFilter === folder?._id
                                ? "selected_filter_button"
                                : ""
                                }`}
                              onClick={() => handleFilter(folder?._id)}
                            >
                              {" "}
                              {folder?.name}{" "}
                            </button>
                          );
                        })
                        : ""}
                    </div>
                  ) : null}
                  {/* </div> */}
                  <SkeletonLoading
                    loaded={!loading}
                    loader={<PageSkeletonLoader />}
                  >
                    {/* ==================================== Favorites section ====================================================== */}
                    <div className={Styles.WorkspaceFoldersMainWrapper}>
                      {selectedFilterOption?.text === "Favourites" && <FavoriteSection favoriteFiles={favoriteFiles} workspace_id={workspace_id} />}
                      {
                        <FolderSection
                          selectedFolder={selectedFolder}
                          handleRenameFolder={handleRenameFolder}
                          toggleConfirmationPopup={toggleConfirmationPopup}
                          workspace_id={workspace_id}
                          workspaceFolders={workspaceFolders}
                          selectedFilterOption={selectedFilterOption}
                          favoriteFiles={favoriteFiles}
                          //modal props
                          toggleConfirmationTrashPopup={toggleConfirmationTrashPopup}
                          setToggleConfirmationTrashPopup={setToggleConfirmationTrashPopup}
                          proceedFolderInTrash={proceedFolderInTrash}
                          deleteFolderStatus={deleteFolderStatus}
                        />
                      }
                    </div>
                  </SkeletonLoading>
                </div>
          <WorkspaceJoinModal show={workspaceSettingModal} setShow={setWorkspaceSettingModal} handleClick={() => setWorkspaceSettingModal(false)} />
          <WorkspaceUploadModal show={createNewFolderModal} onHide={() => setCreateNewFolderModal(false)} setNewFolderName={setNewFolderName} newFolderName={NewFolderName}  setUploadedFile={setUploadedFile} uploadedFile={uploadedFile} ResultImg={ResultImg} createNewFolder={createNewFolder} folderLoading={folderLoading} />
          <WorkspaceRenameFolderModal fieldPlaceholder={"Folder"} buttonLabel={"Rename Folder"} show={RenameFolderModal} onHide={() => setRenameFolderModal(false)} RenameFolderName={RenameFolderName} setRenameFolderName={setRenameFolderName} renameFolderAction={renameFolderAction} updateFileNameStatus={updateFileNameStatus}/>
          <CreateSportsPlayFileModal show={showCreateFileModal} setShow={setCreateFileModal} handleClick={() => setCreateFileModal(false)} workSpaceId={workspace?._id} sports={workspace?.sports} sportsTeamId={workspace?.sportsTeamId} canvasType={canvasType} navigateToHomePage={false}
        />
        </div>
      </SkeletonLoading>
    </>
  );
};

export default index;
