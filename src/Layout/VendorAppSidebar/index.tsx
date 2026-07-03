import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Styles from "./styles.module.scss";
import { useLocation } from "react-router-dom";
import { AppDispatch } from "src/store";
import { useTask } from "src/hooks/form/useTask";
import TooltipCustom from "src/components/common/TooltipCustom";
import { toggleSidebarClose } from "src/store/apps/LayoutActions";
import UploadFileToSpaceModal from "src/components/Modals/UploadFileToSpaceModal";
import UploadFileToVendorData from "src/components/Modals/UploadFileToVendorData";
import { useAuth } from "src/hooks/useAuth";
// Icons
const SignOutIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/signoutIcon.png"
const VendorAppSidebar = () => {
  const location = useLocation();
  const topButtonsRef = useRef(null);
  const ref = useRef(null);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const { getAllTasks, getAllUsersTasks, store: { isFetched }, } = useTask();
  const { permission,handleLogout} = useAuth();
  const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);
  const [seletedItem, setSelectedItem] = useState("");
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [showDataUpload, setShowDataUpload] = useState(false);
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [NoTaskError, setNoTaskError] = useState(false)
  const [Task, setTask] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [fileAttachments, setFileAttachments] = useState([]);
  const [clearAttachmentModal, setClearAttachmentModal] = useState(false);

  const fetchTasks = async (fetchNew = false) => {
    if (fetchNew) {
      setIsLoading(true)
      // @ts-ignore
      const { payload: { data: { result }, }, } = !permission['tasksAdmin'] ? await getAllUsersTasks({ page: 1, limit: 20 }) : await getAllTasks({ page: 1, limit: 20 });
      setIsLoading(false)
      if (!result.length) {
        setNoTaskError(true)
      } else {
        setNoTaskError(false)
      }
      if (!result.length) return setHasMore(false)
      setHasMore(true)
      setCurrentPage(prevState => prevState + 1)
      return setTask(result)
    } else {
      // @ts-ignore
      const { payload: { data: { result }, }, } = !permission['tasksAdmin'] ? await getAllUsersTasks({ page: currentPage, limit: 20 }) : await getAllTasks({ page: currentPage, limit: 20 });
      if (!result.length) return setHasMore(false)
      setTask([...Task, ...result])
      setCurrentPage(prevState => prevState + 1)
    }
  };

  useEffect(() => {
    fetchTasks(true);
  }, [isFetched])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        if (seletedItem?.length > 0) {
          setSelectedItem("");
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [seletedItem]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  useEffect(() => {
    if (location?.pathname?.includes('/setting') && IsSidebarOpen) {
      dispatch(toggleSidebarClose())
    }
  }, [location?.pathname])

  return (
    <>
      <div className={Styles.SidebarMain} ref={topButtonsRef}>
        <div className={Styles.SidebarNavigationMain} >
          <div className={Styles.SidebarNavigation}>
            <div className={Styles.SidebarNavigationIconMain}>
             
            </div>

            <div className={Styles.LogoutMain}>
              <TooltipCustom
                content={"Logout"}
                icon={
                  <div className={Styles.Logout}>
                    <img fetchPriority="high" decoding="async"loading="lazy" src={SignOutIcon} alt="Signout" onClick={() => handleLogout()} />
                  </div>

                }
                customClass={""}
                key="Logout-ToolTip"
              />
            </div>
          </div>
        </div>

        {/* <div className={`${Styles.NewSidebarRightMain} ${IsSidebarOpen ? Styles.ShowRightSide : Styles.HideRightSide} ${location?.pathname?.includes('/setting') ? Styles.fixesRightSide : ''}`}>
        
        </div> */}
        {/* <UploadFileModal
        show={ShowUploadModal}
        uploadFilesPathway={""}
        uploadFile={(files) => { }}
        uploadFiles={(e) => { }}
        setShow={setShowUploadModal}
      /> */}
        <UploadFileToSpaceModal
          show={ShowUploadModal}
          setShow={setShowUploadModal}
          varient="messagesScreenFileUploader"
        />
        <UploadFileToVendorData
          show={showDataUpload}
          setShow={setShowDataUpload}
          varient="messagesScreenFileUploader"
          setFileAttachments={setFileAttachments}
          clearAttachmentModal={clearAttachmentModal}
          setClearAttachmentModal={setClearAttachmentModal}
          fileType={"GDS"}
          currentFilter="All"
        />
      </div >
    </>
  );
};

export default VendorAppSidebar;
