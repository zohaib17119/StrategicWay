import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import Dropdown from "react-bootstrap/Dropdown";
import { FiMoreHorizontal } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/components/Modals/ConfirmationModal";
import FavoriteSection from "../FavoriteSection";
import WorkspaceFileCard from "src/components/WorkspaceFileCard";
import { MdAdd } from "react-icons/md"; 

const FolderSection = ({
    selectedFolder,
    handleRenameFolder,
    toggleConfirmationPopup,
    workspace_id,
    workspaceFolders,
    selectedFilterOption,
    favoriteFiles,
    //modal props
    toggleConfirmationTrashPopup,
    setToggleConfirmationTrashPopup,
    proceedFolderInTrash,
    deleteFolderStatus
}) => {

    const navigate = useNavigate()

    if (selectedFolder) {
        return (
            <div key={selectedFolder?._id} className="mt-4 pt-2">
                <div className="favorits_header_upload dflexCenter">
                    <h2 className="dflexCenter f28 graphik-medium gap-3 ">
                        <span>{selectedFolder?.name}</span>
                        <Dropdown>
                            <Dropdown.Toggle
                                variant="transparent"
                                id={`dropdown-${selectedFolder?._id}`}
                                className="dropdown-qambar f20"
                            >
                                <FiMoreHorizontal />
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item
                                    onClick={() =>
                                        handleRenameFolder(
                                            selectedFolder?._id,
                                            selectedFolder?.name
                                        )
                                    }
                                >
                                    Rename Folder
                                </Dropdown.Item>
                                <Dropdown.Item>Download Folder</Dropdown.Item>
                                <Dropdown.Item
                                    className="c-secondary"
                                    onClick={() => {
                                        toggleConfirmationPopup(selectedFolder?._id);
                                    }}
                                >
                                    Delete Folder
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </h2>
                </div>

                <div className=" w-100">
                    <Swiper
                        modules={[
                            Navigation,
                            Pagination,
                            Scrollbar,
                            A11y,
                        ]}
                        spaceBetween={15}
                        breakpoints={{
                            1800: {
                                slidesPerView: 3,
                            },
                            1600: {
                                slidesPerView: 3,
                            },
                            1024: {
                                slidesPerView: 3,
                            },
                            700: {
                                slidesPerView: 2,
                            },
                        }}
                        navigation
                        scrollbar={{ draggable: true }}
                        className="Swiper_workspacefile"
                    >
                        {selectedFolder?.files?.length
                            ? selectedFolder?.files.map((file, index) => {
                                return (
                                    <SwiperSlide key={file?._id} style={{ zIndex: 10 + selectedFolder.files.length - index }}>
                                        <WorkspaceFileCard
                                            file={file}
                                            fileDropdownAlignment="bottomRightQa"
                                            workspaceId={workspace_id}
                                        />
                                    </SwiperSlide>
                                );
                            })
                            : ""}
                        <SwiperSlide>
                            <div
                                className="uplode_section cursor-pointer"
                                id="fav"
                                onClick={() =>
                                    navigate(
                                        `/matchupfile/matchupfilesUpload?workspace_id=${workspace_id}&folder_id=${selectedFolder?._id}`
                                    )
                                }
                            >
                                <MdAdd className="plus" />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        )
    } else if (workspaceFolders?.length && selectedFilterOption?.text != "Favourites") {
        return (
            <>
                <FavoriteSection favoriteFiles={favoriteFiles} workspace_id={workspace_id} />
                {workspaceFolders?.map((folder) => {
                    return (
                        <div key={folder?._id} className="mt-4 pt-2">
                            <div className="favorits_header_upload dflexCenter">
                                <h2 className="dflexCenter f28 graphik-medium gap-3 ">
                                    <span>{folder?.name}</span>
                                    <Dropdown>
                                        <Dropdown.Toggle
                                            variant="transparent"
                                            id={`dropdown-${folder?._id}`}
                                            className="dropdown-qambar f20"
                                        >
                                            <FiMoreHorizontal />
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu>
                                            <Dropdown.Item
                                                onClick={() =>
                                                    handleRenameFolder(
                                                        folder?._id,
                                                        folder?.name
                                                    )
                                                }
                                            >
                                                Rename Folder
                                            </Dropdown.Item>
                                            {/* <Dropdown.Item>Download Folder

                                            </Dropdown.Item> */}
                                            <Dropdown.Item
                                                className="c-secondary"
                                                onClick={() => {
                                                    toggleConfirmationPopup(folder?._id);
                                                }}
                                            >
                                                Delete Folder
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </h2>
                            </div>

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
                            <div className=" w-100">
                                <Swiper
                                    modules={[
                                        Navigation,
                                        Pagination,
                                        Scrollbar,
                                        A11y,
                                    ]}
                                    spaceBetween={15}
                                    breakpoints={{
                                        1800: {
                                            slidesPerView: 3,
                                        },
                                        1600: {
                                            slidesPerView: 3,
                                        },
                                        1024: {
                                            slidesPerView: 3,
                                        },
                                        700: {
                                            slidesPerView: 2,
                                        },
                                    }}
                                    navigation
                                    scrollbar={{ draggable: true }}
                                    className="Swiper_workspacefile"
                                >
                                    {folder?.files?.length
                                        ? folder?.files.map((file, index) => {
                                            return (
                                                <SwiperSlide key={file?._id} style={{ zIndex: 10 + folder.files.length - index }}>
                                                    <WorkspaceFileCard
                                                        file={file}
                                                        fileDropdownAlignment="bottomRightQa"
                                                        workspaceId={workspace_id}
                                                    />
                                                </SwiperSlide>
                                            );
                                        })
                                        : ""}
                                    <SwiperSlide>
                                        <div
                                            className="uplode_section cursor-pointer"
                                            id="fav"
                                            onClick={() =>
                                                navigate(
                                                    `/matchupfile/matchupfilesUpload?workspace_id=${workspace_id}&folder_id=${folder?._id}`
                                                )
                                            }
                                        >
                                            <MdAdd className="plus" />
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </div>
                    );
                })}
            </>
        )
    }
}

export default FolderSection