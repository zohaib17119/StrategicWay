import { useEffect, useState, memo } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { imageExtenions, videoExtenions, docsExtenions, sheetsExtenions, pdfExtenions, presentationExtenions, fileExtenions } from "src/utils/fileextenions";
import Search from "src/components/common/Search";
import Styles from "./styles.module.scss";
import { useLocation } from "react-router-dom";
import SelectOne, { ISelectOneOption } from "src/components/common/Form/SelectOne";
import FileSection from "./FileSection";
import SkeletonLoading from "src/components/SkeletonLoading";
import FilesTabLoader from "src/components/SkeltonLoaders/FilesTabLoader";
import { use100Ms } from "src/hooks/use100Ms";
import { handleRemoveWorkspaceRoom, setWorkspaceStorageRoomId } from "src/store/apps/workspace";
import { useDispatch } from "react-redux";
import { RootState, useAppSelector } from "src/store";
interface IFilesTab {
  workspaceId: string;
  workspaceList: ISelectOneOption[];
  selectedWorkspace: ISelectOneOption;
  setSelectedWorkspace: (e: any) => void;
  RigthTab?: boolean;
  callApi?: boolean;
  setCallApi?: (value: boolean) => void;
}

const FilesTab = ({ callApi, setCallApi = () => {}, workspaceId, workspaceList, selectedWorkspace, setSelectedWorkspace, RigthTab = true }: IFilesTab) => {
  const menuItemHeadings = ["All", "Images", "Videos", "Documents", "Templates"];
  const { getWorkspaceById, getFilesByWorkspaceId} = useWorkspace();
  const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);
  const workspaceFolders = useAppSelector((state : RootState) => state.Workspace.workspaceFolders);
  const filesTabStatus = useAppSelector((state : RootState) => state.Workspace.filesTabStatus);
  const location = useLocation();
  const dispatch = useDispatch();
  const { leaveRoom , isConnected} = use100Ms();

  const [searchText, setSearchText] = useState('');
  const [imageList, setImageList] = useState([]);
  const [FavList, setFavList] = useState([]);
  const [videoList, setVideoList] = useState([]);
  const [docsList, setDocsList] = useState([]);
  
  useEffect(() => {
    if (location?.pathname.startsWith("/workspacesfile") || location?.pathname.startsWith("/matchupfile") || !isConnected) return;
    if (!workspaceId) return;
    getWorkspaceById(workspaceId);
  }, [workspaceId, location?.pathname, callApi]);

  useEffect(() => {
    if (!workspaceId) return;
    const delay = setTimeout(() => {
      getFilesByWorkspaceId({ id: workspaceId, query: searchText });
    }, 1200);

    return () => clearTimeout(delay);
  }, [searchText, workspaceId]);

  useEffect(() => {
    const workspaceImages = workspaceFolders?.flatMap((folder) => {
      return folder?.files?.map((file) => {
        if (imageExtenions?.includes(file?.extension) && file?.fav) {
          return {
            _id: file?._id,
            name: file?.name,
            extension: file?.extension,
            url: file?.url,
          };
        }
        if (videoExtenions?.includes(file?.extension) && file?.fav) {
          return {
            _id: file?._id,
            name: file?.name,
            extension: file?.extension,
            url: file?.url,
          };
        }
        if ((docsExtenions?.includes(file?.extension) ||
          sheetsExtenions?.includes(file?.extension) ||
          pdfExtenions?.includes(file?.extension) ||
          fileExtenions?.includes(file?.extension) ||
          presentationExtenions?.includes(file?.extension))
          && file?.fav) {
          return {
            _id: file?._id,
            name: file?.name,
            extension: file?.extension,
            url: file?.url,
          };
        }
      })?.filter((file) => file != undefined);
    });
    setFavList(workspaceImages);
  }, [workspace]);

  useEffect(() => {
    const workspaceImages = workspaceFolders?.flatMap((folder) => {
      return folder?.files?.map((file) => {
        if (imageExtenions?.includes(file?.extension)) {
          return {
            _id: file?._id,
            name: file?.name,
            extension: file?.extension,
            url: file?.url,
          };
        }
      })?.filter((file) => file != undefined);
    });
    setImageList(workspaceImages);
  }, [workspace]);

  useEffect(() => {
    const workspaceVideos = workspaceFolders?.flatMap((folder) => {
      return folder?.files?.map((file) => {
        if (videoExtenions?.includes(file?.extension)) {
          return {
            _id: file?._id,
            name: file?.name,
            extension: file?.extension,
            url: file?.url,
          };
        }
      })?.filter((file) => file != undefined);
    });
    setVideoList(workspaceVideos);
  }, [workspace]);

  useEffect(() => {
    const workspaceDocs = workspaceFolders?.flatMap((folder) => {
      return folder?.files?.map((file) => {
        if (docsExtenions?.includes(file?.extension) || sheetsExtenions?.includes(file?.extension) || pdfExtenions?.includes(file?.extension) || fileExtenions?.includes(file?.extension) || presentationExtenions?.includes(file?.extension)) {
          return {
            _id: file?._id,
            name: file?.name,
            extension: file?.extension,
            url: file?.url,
          };
        }
      })?.filter((file) => file != undefined);
    });
    setDocsList(workspaceDocs);
  }, [workspace]);

  const selectWorkspace = (selectedWorkspace: ISelectOneOption) => {
    setSelectedWorkspace(selectedWorkspace);
    moveToWorkspace(selectedWorkspace);
  };

  const moveToWorkspace = (selectedWorkspace: ISelectOneOption) => {
    const workspaceRoom = localStorage.getItem("workspaceRoom");
    if (!workspaceRoom) {
      setCallApi(false);
      return;
    }

    const currentRoom = JSON.parse(workspaceRoom).workspaceId;
    if (!currentRoom) {
      return;
    }

    if (currentRoom !== selectedWorkspace?._id) {
      leaveRoom();
      dispatch(handleRemoveWorkspaceRoom());
      dispatch(setWorkspaceStorageRoomId(selectedWorkspace?._id))
      localStorage.setItem("workspaceRoom", JSON.stringify({
        workspaceId: selectedWorkspace?._id,
      }));
    }
  };

  const handleWorkspaceChange = (selectedOption: ISelectOneOption) => {
    selectWorkspace(selectedOption);
  };

  return (
    <div>
      <div className="my-3">
        <Search onChange={(e) => setSearchText(e.target.value)} value={searchText} placeholder="Search Keyword" size="medium" icon={true} variant="underline" />
      </div>

        <div>
          {workspaceList?.length ?
            <SelectOne
              customClasses="f14"
              value={selectedWorkspace}
              options={workspaceList}
              disabled={location?.pathname?.startsWith("/workspacesfile") || filesTabStatus === "pending"}
              onChange={handleWorkspaceChange}
            />
            : null}
        </div>

          <SkeletonLoading loaded={filesTabStatus !== "pending" ? true : false} loader={<FilesTabLoader />}>
        <div className={Styles.FileOptions}>
          {menuItemHeadings?.map((el, i) => {
            return (<div key={i} className={`${Styles.menuItem} graphik-reg cursor-pointer`}>{el}</div>)
          })}
        </div>

        <div style={RigthTab ? null : { maxHeight: '50vh' }} className={Styles.FilesPreviewMainWrapper}>
          <FileSection data={FavList} heading="Favorites" workspaceId={workspaceId} text={searchText} limit={4} status={filesTabStatus} RigthTab={RigthTab} />
          <FileSection data={imageList} heading="Images" workspaceId={workspaceId} text={searchText} limit={4} status={filesTabStatus} RigthTab={RigthTab} />
          <FileSection data={videoList} heading="Videos" workspaceId={workspaceId} text={searchText} limit={4} status={filesTabStatus} RigthTab={RigthTab} />
          <FileSection data={docsList} heading="Documents" workspaceId={workspaceId} text={searchText} limit={4} status={filesTabStatus} RigthTab={RigthTab} />
          <FileSection data={[]} heading="Templates" workspaceId={workspaceId} text={searchText} limit={4} status={filesTabStatus} RigthTab={RigthTab} />
        </div>
      </SkeletonLoading>
    </div>
  );
};

export default memo(FilesTab);
