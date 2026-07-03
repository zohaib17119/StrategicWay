import { useNavigate } from 'react-router-dom';
import Styles from "../styles.module.scss";
import { docsExtenions, fileExtenions, imageExtenions, pdfExtenions, presentationExtenions, sheetsExtenions, videoExtenions } from 'src/utils/fileextenions';
import { capitalizeUppercaseSentence } from 'src/utils/text';
import { IoPlayCircleOutline } from 'react-icons/io5';
// ICONS AND IMAGES IMPORT
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const pdfIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png'
const sheetIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";


const FileSection = ({ data, heading, workspaceId, text, limit, status, RigthTab = true }) => {
    const navigate = useNavigate()

    const handleClick = (fileId, workspaceIds, file) => {
        if (file.extension === ".txt") {
            navigate(`/workspacesfile/agenda?id=${workspaceIds}&fileId=${fileId}`);
        } else {
            navigate(`/workspacesfile/preview?file_id=${fileId}&workspace_id=${workspaceIds}`);
        }
    };


    return (
        <div className="mt-2">
            <div className="dflexCenter justify-content-between">
                <span className="f16 graphik-medium">{heading}</span>
                {data?.length ? <button className="c-primary f14 graphik-reg" onClick={() => navigate(`/workspacesfile/workspacefiles?id=${workspaceId}`)}>See All</button> : null}
            </div>
            <div className={`${Styles.FilesPreviewMain} dflexCenter`}>
                {data?.length ? (data.slice(0, limit).map((file) => {
                    if (imageExtenions?.includes(file.extension)) return (
                        <div key={file?._id} className={`${Styles.FilePreview} ${RigthTab ? null : Styles.FilePreviewSmall}`} onClick={() => navigate(`/workspacesfile/preview?file_id=${file?._id}&workspace_id=${workspaceId}`)}>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={file?.url} alt={file?.name} />
                        </div>
                    )
                    if (videoExtenions?.includes(file.extension)) return (
                        <div key={file?._id} className={`${`${Styles.FilePreview} ${RigthTab ? null : Styles.FilePreviewSmall}`} ${Styles.PlayPause}`} onClick={() => navigate(`/workspacesfile/preview?file_id=${file?._id}&workspace_id=${workspaceId}`)}>
                            <video src={file.url}></video>
                            <span className={Styles.playIcon}><IoPlayCircleOutline size={35} /></span>
                        </div>
                    );

                    if (docsExtenions?.includes(file?.extension) ||
                        sheetsExtenions?.includes(file?.extension) ||
                        pdfExtenions?.includes(file?.extension) ||
                        fileExtenions?.includes(file?.extension) ||
                        presentationExtenions?.includes(file?.extension)) return (
                            <div key={file?._id} className={`${Styles.FilePreview} ${RigthTab ? null : Styles.FilePreviewSmall}`}
                                onClick={() => handleClick(file?._id, workspaceId, file)}
                            >
                                <img
                                    src={
                                        pdfExtenions?.includes(file.extension)
                                            ? pdfIcon
                                            : sheetsExtenions?.includes(file.extension)
                                                ? sheetIcon
                                                : docsIcon
                                    }
                                    alt={file.name}
                                    className={Styles.docIcon}
                                />
                                <p className={`text-center graphik-reg`}> {capitalizeUppercaseSentence(file.name)} </p>
                            </div>
                        )

                    if (sheetsExtenions?.includes(file.extension)) return (
                        <div key={file?._id} className={`${Styles.FilePreview} ${RigthTab ? null : Styles.FilePreviewSmall}`} onClick={() => navigate(`/workspacesfile/preview?file_id=${file?._id}&workspace_id=${workspaceId}`)}>
                            <img fetchPriority="high" decoding="async"src={sheetIcon} alt={file.name} className={Styles.docIcon} />
                            <p className={`text-center graphik-reg`}> {capitalizeUppercaseSentence(file.name)} </p>
                        </div>
                    )
                })
                ) : (
                    <div className={`${Styles.FilesPreviewMain} dflexCenter`}>
                        <p className="my-3 c-secondary  w-100 text-center">
                            {status === "pending" ? "loading..." : null}
                            {text ? `No result found in ${heading}` : `No ${heading} in this workspace yet`}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default FileSection