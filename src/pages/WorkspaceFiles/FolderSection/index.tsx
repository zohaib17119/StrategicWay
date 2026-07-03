import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import Dropdown from "react-bootstrap/Dropdown";
import { FiMoreHorizontal } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/components/Modals/ConfirmationModal";
import FavoriteSection from "../FavoriteSection";
import Styles from "./styles.module.scss"
import { FaPlus } from "react-icons/fa";
import WorkspaceFileCard from "src/components/WorkspaceFileCard";
import { Suspense } from "react";
import '../WorkspaceFiles.css'
import { useSelector } from "react-redux";
import { formatFolderTitle } from "src/utils/text";

const FolderSection = ({ selectedFolder, handleRenameFolder, toggleConfirmationPopup, workspace_id, workspaceFolders, selectedFilterOption, favoriteFiles, toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup, proceedFolderInTrash, deleteFolderStatus }: any) => {
    const navigate = useNavigate()
  const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);

    if (selectedFolder) {
        return (
            <div key={selectedFolder?._id} className={Styles.FolderMainWrapper}>
                <div className={Styles.FolderHeaderMain}>
                    <span>{selectedFolder?.name}</span>
                    <Dropdown>
                        <Dropdown.Toggle variant="transparent" id={`dropdown-${selectedFolder?._id}`} className="dropdown-qambar f20 bg-white">
                            <FiMoreHorizontal />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => handleRenameFolder(selectedFolder?._id, selectedFolder?.name)}>Rename Folder</Dropdown.Item>
                            <Dropdown.Item>Download Folder</Dropdown.Item>
                            <Dropdown.Item className="c-secondary" onClick={() => { toggleConfirmationPopup(selectedFolder?._id); }}>Delete Folder</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>

                <div className={`${Styles.FolderSliderMain} workspaceFoldersBottomScroll`}>
                    <Swiper
                        modules={[Navigation, Pagination, Scrollbar, A11y,]}
                        spaceBetween={15}
                        breakpoints={
                            {
                                1800: { slidesPerView: 3, },
                                1600: { slidesPerView: 3, },
                                1024: { slidesPerView: 3, },
                                700: { slidesPerView: 2, },
                            }}
                        navigation
                        scrollbar={{ draggable: true }}
                        className="WorkspaceFolderSwiper"
                    >
                        {selectedFolder?.files?.length
                            ? selectedFolder?.files.map((file, index) => {
                                return (
                                    <SwiperSlide key={file?._id} >
                                        <WorkspaceFileCard file={file} fileDropdownAlignment="bottomRightQa" workspaceId={workspace_id} />
                                    </SwiperSlide>
                                );
                            }) : null}
                        <SwiperSlide>
                            <div className={Styles.UploadFileMain} id="fav" onClick={() => navigate(`/workspacesfile/workspacefilesUpload?workspace_id=${workspace_id}&folder_id=${selectedFolder?._id}&folder_name=${selectedFolder?.name}`)}>
                                <FaPlus size={30} />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>

            </div >
        )
    }
    else if (workspaceFolders?.length && selectedFilterOption?.text != "Favourites") {
        return (
            <>
                <FavoriteSection favoriteFiles={favoriteFiles} workspace_id={workspace_id} />
        
                {workspaceFolders?.map((folder) => {
                    return (
                        <div key={folder?._id} className={Styles.FolderMainWrapper} >
                            <div className={Styles.FolderHeaderMain}>
                                <span>
                                    {folder?.contactId || folder?.socialStrategyCampaignId
                                        ? formatFolderTitle(folder?.name, folder?.updatedAt)
                                        : folder?.name}
                                </span>
                                <Dropdown>
                                    <Dropdown.Toggle variant="transparent" id={`dropdown-${folder?._id}`} className="dropdown-qambar f20 bg-white">
                                        <FiMoreHorizontal />
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item onClick={() => handleRenameFolder(folder?._id, folder?.name)}>Rename Folder</Dropdown.Item>
                                        {/* <Dropdown.Item>Download Folder</Dropdown.Item> */}
                                        <Dropdown.Item className="c-secondary" onClick={() => { toggleConfirmationPopup(folder?._id); }}>Delete Folder</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>

                            <div className={`${Styles.FolderSliderMain} workspaceFoldersBottomScroll`}>
                                <Swiper
                                    modules={[Navigation, Pagination, Scrollbar, A11y,]}
                                    spaceBetween={15}
                                    breakpoints={
                                        {
                                            1800: { slidesPerView: 3, },
                                            1600: { slidesPerView: 3, },
                                            1024: { slidesPerView: 3, },
                                            700: { slidesPerView: 2, },
                                        }}
                                    navigation
                                    scrollbar={{ draggable: true }}
                                    className="WorkspaceFolderSwiper"
                                >
                                    {folder?.files?.length ? folder?.files.map((file, index) => {
                                        return (
                                            <SwiperSlide key={file?._id} >
                                                <WorkspaceFileCard file={file} fileDropdownAlignment="bottomRightQa" workspaceId={workspace_id} />
                                            </SwiperSlide>
                                        );
                                    }) : null}
                                    <SwiperSlide>
                                        <div className={IsSidebarOpen ? Styles.UploadFileMain : Styles.UploadFileMainSideClose} id="fav" onClick={() => navigate(`/workspacesfile/workspacefilesUpload?workspace_id=${workspace_id}&folder_id=${folder?._id}&folder_name=${folder?.name}`)}>
                                            <FaPlus size={30} />
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                  
                            <Suspense>
                                <ConfirmationModal
                                    show={toggleConfirmationTrashPopup}
                                    onHide={() => setToggleConfirmationTrashPopup(false)}
                                    okLabel={"YES"}
                                    cancelLabel={"NO"}
                                    title={"Confirmation!"}
                                    confirmation={"Are you sure you want to delete this folder?"}
                                    cancel={() => setToggleConfirmationTrashPopup(false)}
                                    proceed={proceedFolderInTrash}
                                    isLoadingStatus={deleteFolderStatus}
                                />
                            </Suspense>
                        </div >
                    );
                })}
            </>
        )
    }
}

export default FolderSection