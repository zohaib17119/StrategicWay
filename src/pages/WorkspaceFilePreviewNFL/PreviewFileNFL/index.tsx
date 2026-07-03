import { useEffect, useRef, useState, memo } from "react";
import { useSelector } from "react-redux";
import { ReactZoomPanPinchRef, TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { IWorkspaceFile } from "src/types/workspace";
import { imageExtenions, audioExtenions, videoExtenions } from "src/utils/fileextenions";
import Annotation from "react-image-annotation";
import { PointSelector } from "react-image-annotation/lib/selectors";
import DocumentViewer from "src/components/DocumentViewer";
import { SendMessageToUsers } from "src/types/notification";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { useDispatch } from "react-redux";
import { sendUserNotificationAction } from "src/store/apps/notification";
import CommonModal from "src/components/Modals/CommonModal";
import "../style.css"
import { useSearchParams } from "react-router-dom";
import { use100Ms } from "src/hooks/use100Ms";
import { useAuth } from "src/hooks/useAuth";
import uniq from "lodash/uniq"; // Specific import for uniqBy
import AudioPlayerMLB from "../AudioPlayerNFL";

interface PreviewFileProps {
    workspace_file: IWorkspaceFile;
    hideAnnotations: boolean;
    transformComponentRef?: React.RefObject<ReactZoomPanPinchRef>;
    zoomClicked?: boolean;
    screenModal?: boolean;
    setScreenModal?: (param: boolean) => void;
}

const PreviewFileNFL = ({workspace_file,hideAnnotations,transformComponentRef,zoomClicked,screenModal,setScreenModal}: PreviewFileProps) => {
    const { addComment, getComment, highlightFileComment } = useWorkspace();
  const { permission, user } = useAuth();

    const comments = useAppSelector((state : RootState) => state.Workspace.comments);
    const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);

    const { LocalPeer } = use100Ms()
    const dispatch = useDispatch<AppDispatch>();
    const [annotations, setannotations] = useState([]);
    const annotationRef = useRef(null);
    const [param] = useSearchParams()
    // Check if sidebar open
    const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);
    const fileId = param.get("file_id")
    // Save Annotations In this State
    const [annotation, setannotation] = useState({});
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    // TO SHOW VIDEO ANNOTATION FORM
    const [isShow, setIsShow] = useState(false);
    const [annotationFormPosition, setAnnotationFormposition] = useState({
        x: 0,
        y: 0,
    });
    const [comment, setComment] = useState("");
    const [focusedCommentIndex, setFocusedCommentIndex] = useState(null);
    const videoRef = useRef(null);

    useEffect(() => {
        getComment(fileId);
    }, [fileId]);

    useEffect(() => {
        if (comments?.length > 0) {
            setannotations(comments);
        } else {
            setannotations([]);
        }
    }, [comments]);

    // START IMAGE ANNOTATION WORK
    const onChange = (annotation) => {
        setannotation(annotation);
        if (Object.keys(annotation).length > 0) {
            setIsDragging(false);
        } else {
            setIsDragging(true);
        }
    };

    const onSubmit = async (annotation) => {
        const { geometry, data } = annotation;
        setannotation({});
        const payload = {
            workspaceId: workspace_file.workspaceId,
            fileId: workspace_file._id,
            annotation: {
                data: {
                    ...data,
                    id: new Date().valueOf(),
                    type: "Image",
                },
                geometry: { ...geometry, height: 5, width: 5 },
            },
        };
        const response = await addComment(payload)

        if (response) {
            const CoHostAndParticipants = workspace?.workspacesession?.participants?.map((el) => {
                return el?._id
            })
            const FilterWorkspacePeoples =uniq([...CoHostAndParticipants, workspace?.host]).filter((el) => el !== user?._id)
            const notification: SendMessageToUsers = {
                userIds: FilterWorkspacePeoples,
                type: "notification",
                title: `Workspace File Annotation Added`,
                notificationMessage: `added a new annotation in ${workspace_file?.name}`,
                body: `added a new annotation in ${workspace_file?.name}`,
                isInApp: true,
                isPush: true,
                isSilent: false,
                inAppRedirect: `/workspacesfile/workspacefiles?id=${response?.payload?.data?.workspaceId}`,
                icon: "",
                sound: "sound",
                click_action: ""
            };
            dispatch(sendUserNotificationAction(notification));
            setComment("");
        }
    };
    // IMAGE ANNOTATION WORK END HERE

    const handleMouseMove = (e) => {
        const rect = e?.currentTarget?.getBoundingClientRect();
        const offsetX = e?.clientX - rect?.x;
        const offsetY = e?.clientY - rect?.y;
        setPosition({
            x: (offsetX / rect.width) * 100,
            y: (offsetY / rect.height) * 100,
        });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const saveAnnotations = async () => {
        const data = {
            data: {
                id: new Date().valueOf(),
                text: comment,
                type: "Video",
            },
            geometry: {
                height: 5,
                width: 5,
                duration: videoRef?.current?.currentTime?.toString(),
                type: "RECTANGLE",
                ...annotationFormPosition,
            },
        };

        const payload = {
            workspaceId: workspace_file.workspaceId,
            fileId: workspace_file._id,
            annotation: data,
        };
        await addComment(payload).then((res) => {
            setComment("");

        });
        setIsShow(false);
        setComment("");
    };

    const handleCommentClick = (timestamp) => {
        videoRef.current.currentTime = timestamp;
        videoRef?.current?.pause();
    };

    if (imageExtenions?.includes(workspace_file?.extension)) {
        return (
            <>
                {isDragging && (
                    <div
                        style={{
                            position: "absolute",
                            backgroundColor: "#bdbdbd90",
                            color: "#fff",
                            padding: "5px",
                            borderRadius: "5px",
                            userSelect: "none",
                            left: position.x - (IsSidebarOpen ? 440 : 170), // with sidebar ope 440,
                            top: position.y - (IsSidebarOpen ? 100 : 100), // with sidebar open 100,
                            zIndex: 10,
                        }}
                    >
                        Click and Drag to annotate
                    </div>
                )}
                <div
                    onMouseMove={(e) => {
                        const offsetX = e?.clientX;
                        const offsetY = e?.clientY;
                        setPosition({
                            x: offsetX,
                            y: offsetY,
                        });
                    }}
                    onMouseLeave={handleMouseUp}
                    style={{ position: "relative", cursor: "pointer" }}
                >
                    <section className={`annotation-wrapper border-1`}>
                        {zoomClicked ? (
                            <TransformWrapper
                                initialScale={1}
                                wheel={{ disabled: true }}
                                panning={{ disabled: true }}
                                doubleClick={{ disabled: true }}
                                pinch={{ disabled: true }}
                                ref={transformComponentRef}
                            >
                                {({ zoomIn, zoomOut }) => (
                                    <>
                                        <TransformComponent>
                                            <Annotation
                                                className={`annotaton_container`}
                                                ref={annotationRef}
                                                src={workspace_file?.url}
                                                alt="Two pebbles anthropomorphized holding hands"
                                                annotations={annotations}
                                                type={PointSelector.type}
                                                value={annotation}
                                                onChange={onChange}
                                                onSubmit={onSubmit}
                                                disableAnnotation={true}
                                                renderHighlight={(e) =>
                                                    renderHighlight(
                                                        e,
                                                        highlightFileComment,
                                                        hideAnnotations
                                                    )
                                                }
                                                // @ts-ignore
                                                renderContent={(e) =>
                                                    renderContent(e)
                                                }
                                                onCancel={() => {
                                                }}
                                            />
                                        </TransformComponent>
                                    </>
                                )}
                            </TransformWrapper>
                        ) : (
                            <img
                                src={workspace_file?.url}
                                alt="worspace image"
                                style={{ width: "100%",height: "100%" }} />
                        )}
                    </section>
                </div>
                <CommonModal fullScreen={true} header="Preview" show={screenModal} setShow={setScreenModal} Component={
                    <div className="modal-fullscreen-container">
                        <img fetchPriority="high" decoding="async"className="modal-image" src={workspace_file?.url} alt="worspace image" />
                    </div>}
                />
            </>
        );
    } else if (audioExtenions?.includes(workspace_file?.extension)) {
        return (
            <>
                <div
                    className="workspaces_preview_main mt-2"
                    style={{ position: "relative" }}
                >
                    <AudioPlayerMLB
                        annotations={annotations}
                        audioFile={workspace_file?.url}
                    />
                    {/* <audio src={workspace_file?.url} controls></audio> */}
                </div>
            </>
        );
    } else if (videoExtenions?.includes(workspace_file?.extension)) {
        return (
            <>
                <div
                    className="workspaces_preview_main mt-2"
                    style={{ position: "relative", cursor: "pointer" }}
                >
                    <div style={{background: '#000'}}>
                        <video
                            ref={videoRef}
                            onClick={() => {
                                setIsShow(true);
                                setAnnotationFormposition(position);
                                videoRef?.current?.play();
                            }}
                            src={workspace_file?.url}
                            controls
                        />

                    </div>
                </div>
            </>
        );
    } else {
        return <DocumentViewer url={workspace_file?.url} extension={workspace_file?.extension} />;
    }
};



const Box = ({ children, geometry, style }) => (
    <div
        style={{
            ...style,
            position: "absolute",
            left: `${geometry.x}%`,
            top: `${geometry.y}%`,
            height: "20px",
            width: "20px",
            borderRadius: 100,
            backgroundColor: "var(--primary)",
            borderColor:'var(--primary)',
            zIndex: 1,
        }}
    >
        {children}
    </div>
);

function renderHighlight({ annotation, active }, highlightFileComment, hideAnnotations) {
    const { geometry } = annotation;
    if (!geometry) return null;

    // Hide annotations
    if (hideAnnotations) return;

    return (
        <div
            onClick={() => {
                highlightFileComment(annotation._id);
            }}
        >
            <Box
                key={annotation.data.id}
                geometry={geometry}
                style={{
                    border: "solid 3px red",
                    boxShadow: active && "0 0 20px 20px rgba(255, 255, 255, 0.3) inset",
                }}
            >
                <></>
            </Box>
        </div>
    );
}

function renderContent({ annotation }) {
    const { geometry } = annotation;
    return (
        <div
            key={annotation.data.id}
            style={{
                background: "#fff",
                color: "#000",
                padding: 10,
                position: "absolute",
                fontSize: 16,
                left: `${geometry.x + 1}%`,
                top: `${geometry.y + 3}%`,
                borderRadius: 10,
                zIndex: 1,
            }}
        >
            <div>{annotation.data.text}</div>
        </div>
    );
}

export default memo(PreviewFileNFL)