import React from 'react'
import Button from "src/components/common/Button";
import { useNavigate } from 'react-router-dom';
import './styles.css'
import Heading from 'src/components/common/Heading'
import WorkspaceHeader from 'src/components/WorkspaceHeader'
import WorkspaceFilePreview from 'src/pages/WorkspaceFilePreview';
import { AiOutlineZoomIn, AiOutlineZoomOut, AiFillStar } from 'react-icons/ai';
import { RiFullscreenFill, RiDownload2Line } from 'react-icons/ri';
import { IoChevronBackOutline } from 'react-icons/io5';
const VideoPreview = () => {

    const navigate = useNavigate();

    const handleBackClick = () => {
        navigate(-1);
    };

    return (
        <>
            <WorkspaceHeader />
            <div className="description-header d-flex justify-content-between align-items-center">
                <Heading
                    label={`Assist of the Night: Tristan Vukcevic`}
                    variant="heading2"
                    className="graphik-medium f28 my-4 "
                />

                <Button

                    label="Back to Files"
                    variant="transparent"
                    customClasses="playerDetailsSwitchBtn "
                    color="primary"
                    onClick={handleBackClick}
                    icon={<IoChevronBackOutline />}
                    iconLocation='before'
                />

            </div>
            <div className="my-1">
                <div className={`d-flex justify-content-center mainVideo`}>
                    <video
                        controls
                    >
                        <source src="https://via.placeholder.com/800" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
            <div className="workspace_file_footer ">
                <div className="dflexCenter gap-4">
                    <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom">
                        <p className="f16">Zoom: 0%</p>
                        <AiOutlineZoomIn className="cursor-pointer" />
                        <AiOutlineZoomOut className="cursor-pointer" />
                    </div>
                    <div className="workspacesfilepng_like cursor-pointer d-flex">
                        <AiFillStar className={`align-self-center `} />
                        <p className="f16">Favorite</p>
                    </div>
                    <div className="workspacesfile_fullScreen d-flex align-items-center">
                        <p className="f16">Full Screen</p>
                        <RiFullscreenFill className="cursor-pointer align-self-center" />
                    </div>
                    <div className="workspacesfile_fullScreen d-flex align-items-center">
                        <p className="f16 me-2">Hide markers</p>
                        <div className={`customSwitchLabel`}>
                            <div className="customSwitchButtonClasses"></div>
                        </div>
                    </div>
                </div>
                <div className="workspacesfile_download cursor-pointer">
                    <RiDownload2Line />
                </div>
            </div>
        </>
    )
}

export default VideoPreview

