import { Col, Row } from "react-bootstrap";
import { IoChevronBackOutline } from "react-icons/io5";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Styles from "./styles.module.scss"
import { useEffect, useRef, useState } from "react";
import { FaLinkedin, FaXTwitter, FaInstagram, FaThreads, FaYoutube, FaFacebookF, FaPinterest, FaGoogle } from "react-icons/fa6";
import { Form, OverlayTrigger, Tooltip } from 'react-bootstrap';
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button';
import { BsX, BsUpload, BsArrowsFullscreen } from 'react-icons/bs';
import CampaignPostPreviewModal from 'src/components/Modals/CampaignPostPreviewModal';
import { useSocialStrategy } from 'src/hooks/form/useSocialStrategy';
import { uploadToS3 } from "src/utils/s3";
import { useAuth } from "src/hooks/useAuth";
import CreativeEditorSDKComponent from "src/components/CreativeEditorSDKComponent";
import EditGMBCampaignPostSkeletonLoader from "src/components/SkeltonLoaders/EditGMBCampaignPostSkeletonLoader";
import { generatePostContent } from "src/utils/SocialMediaFunc";

const EditGMBCampaignPost = () => {
    const params = useParams();
    const [param] = useSearchParams()
    const campaignId = params.id;
    const postId = params.postid;
    const type = param.get("type")
    const navigate = useNavigate();
    const [imageData, setImageData] = useState("");
    const [sourceUrl, setSourceUrl] = useState("");
    const { user } = useAuth()
    const businessId: string = user.businessId

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [mediaPreview, setMediaPreview] = useState<string | null>(null);
    const [postDate, setPostDate] = useState<string>('');
    const [postTime, setPostTime] = useState<string>('');
    const [timezone, setTimezone] = useState<string>('EST');
    const [buttonType, setButtonType] = useState<string>('None');
    const [previewtext, setPreviewtext] = useState<string>('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua');
    const [showEditModal, setShowEditModal] = useState(false);
    const [platforms, setPlatforms] = useState([]);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const { getCampaignPostDetailbyId, updateCampaignPostDetailbyId, store: { post } } = useSocialStrategy(null);
    const [mediaType, setMediaType] = useState<string | null>(null);
    const [uploadedMediaUrl, setUploadedMediaUrl] = useState<string>('');
    const [showEditor, setShowEditor] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Loading states
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Original data for comparison
    const [originalData, setOriginalData] = useState({
        imageData: "",
        sourceUrl: "",
        buttonType: "None",
        previewtext: "",
        postDate: "",
        postTime: "",
        timezone: "EST"
    });

    const availablePlatforms = [
        { name: "LinkedIn", icon: FaLinkedin },
        { name: "X (Twitter)", icon: FaXTwitter },
        { name: "Instagram", icon: FaInstagram },
        { name: "Threads", icon: FaThreads },
        { name: "YouTube", icon: FaYoutube },
        { name: "Facebook", icon: FaFacebookF },
        { name: "Pinterest", icon: FaPinterest },
        { name: "Google", icon: FaGoogle }
    ];

    // Helper function to get current year-month
    const getCurrentYearMonth = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        return `${year}-${month}`;
    };

    // Check if there are any changes
    const hasChanges = () => {
        return (
            uploadedFile !== null ||
            sourceUrl !== originalData.sourceUrl ||
            buttonType !== originalData.buttonType ||
            previewtext !== originalData.previewtext ||
            postDate !== originalData.postDate ||
            postTime !== originalData.postTime ||
            timezone !== originalData.timezone
        );
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Determine media type first
        let mediaTypeToSet = '';
        if (file.type.startsWith('image/')) {
            mediaTypeToSet = 'Image';
        } else if (file.type.startsWith('video/')) {
            mediaTypeToSet = 'Video';
        } else {
            console.error("Unsupported file type");
            return;
        }
        setMediaType(mediaTypeToSet);

        // Create local preview URL for display
        const localPreviewURL = URL.createObjectURL(file);
        setMediaPreview(localPreviewURL);
        setUploadedFile(file);
        // Clear any previously uploaded URL since we have a new file
        setUploadedMediaUrl('');
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleShowPreview = () => {
        setShowEditModal(!showEditModal);
    };

    const handleRemove = () => {
        setMediaPreview(null);
        setUploadedFile(null);
        setUploadedMediaUrl('');

        // Reset mediaType to match the original API content
        if (post?.media?.mediaFormat) {
            if (post.media.mediaFormat === 'VIDEO') {
                setMediaType('Video');
            } else if (post.media.mediaFormat === 'PHOTO') {
                setMediaType('Image');
            }
        } else {
            const url = imageData.toLowerCase();
            if (url.includes('.mp4') || url.includes('.mov') || url.includes('.avi') || url.includes('.webm')) {
                setMediaType('Video');
            } else {
                setMediaType('Image');
            }
        }

        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    // Fetch initial post data
    useEffect(() => {
        const fetchData = async () => {
            if (!campaignId || !postId || !type) return;

            setIsLoading(true);
            try {
                await getCampaignPostDetailbyId(campaignId, postId, type);
            } catch (error) {
                console.error("Error fetching post data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [campaignId, postId, type]);

    // Handle GMB media data loading
    useEffect(() => {
        if (type === 'GMB' && post?.media?.sourceUrl) {
            setImageData(post.media.sourceUrl);
            // Determine media type based on mediaFormat from API
            if (post.media.mediaFormat === 'VIDEO') {
                setMediaType('Video');
            } else if (post.media.mediaFormat === 'PHOTO') {
                setMediaType('Image');
            } else {
                const url = post.media.sourceUrl.toLowerCase();
                if (url.includes('.mp4') || url.includes('.mov') || url.includes('.avi') || url.includes('.webm')) {
                    setMediaType('Video');
                } else {
                    setMediaType('Image');
                }
            }
        }
    }, [post?.media, type]);

    // Set post content and other fields
    useEffect(() => {
        if (post) {
            // Set content
            if (post.summary) {
                setPreviewtext(post.summary);
            }

            // Set date and time
            if (post.datetime) {
                const date = new Date(post.datetime);
                const formattedDate = date.toISOString().split('T')[0];
                const formattedTime = date.toTimeString().slice(0, 5);

                setPostDate(formattedDate);
                setPostTime(formattedTime);
            }

            // Set timezone
            if (post.region) {
                setTimezone(post.region);
            }

            // Set call to action fields
            if (post.callToAction) {
                setButtonType(post.callToAction.actionType || 'None');
                setSourceUrl(post.callToAction.url || '');
            }
        }
    }, [post]);

    // Set original values when post data is loaded
    useEffect(() => {
        if (post) {
            const initialImageData = post?.media?.sourceUrl || "";
            const initialSourceUrl = post?.callToAction?.url || "";
            const initialButtonType = post?.callToAction?.actionType || "None";
            const initialPreviewText = post?.summary || "";

            let initialPostDate = "";
            let initialPostTime = "";
            if (post?.datetime) {
                const date = new Date(post.datetime);
                initialPostDate = date.toISOString().split('T')[0];
                initialPostTime = date.toTimeString().slice(0, 5);
            }

            const initialTimezone = post?.region || "EST";

            setOriginalData({
                imageData: initialImageData,
                sourceUrl: initialSourceUrl,
                buttonType: initialButtonType,
                previewtext: initialPreviewText,
                postDate: initialPostDate,
                postTime: initialPostTime,
                timezone: initialTimezone
            });
        }
    }, [post]);

    const handleBackToMain = () => {
        navigate(-1);
    };

    const handleSaveChanges = async () => {
        if (!hasChanges()) return;

        setIsSaving(true);
        try {
            const combinedDateTime = postDate && postTime
                ? new Date(`${postDate}T${postTime}`).toISOString()
                : new Date().toISOString();

            // Upload file to S3 if there's a new file selected
            let finalMediaUrl = imageData;
            if (uploadedFile) {
                const currentYearMonth = getCurrentYearMonth();
                const { data: { source } } = await uploadToS3(
                    uploadedFile,
                    `businessId:${businessId}/gmb-strategy-campaign/${currentYearMonth}_${uploadedFile.name}`
                );
                console.log("File uploaded to S3:", source);
                finalMediaUrl = source;
            }

            // Determine media format based on multiple sources
            let mediaFormat = "PHOTO"; // Default to PHOTO

            if (uploadedFile) {
                // If user uploaded a new file, use the file type
                if (uploadedFile.type.startsWith('video/')) {
                    mediaFormat = "VIDEO";
                } else {
                    mediaFormat = "PHOTO";
                }
            } else if (post?.media?.mediaFormat) {
                // If no new upload, use existing mediaFormat from API
                mediaFormat = post.media.mediaFormat;
            } else if (mediaType) {
                // Fallback to current mediaType state
                mediaFormat = mediaType === 'Video' ? 'VIDEO' : 'PHOTO';
            }

            const requestBody: any = {
                id: parseInt(postId),
                media: {
                    mediaFormat: mediaFormat,
                    sourceUrl: finalMediaUrl
                },
                region: timezone,
                languageCode: "en-US",
                summary: previewtext,
                datetime: combinedDateTime
            };

            // Only add callToAction if buttonType is not 'None'
            if (buttonType !== 'None') {
                requestBody.callToAction = {
                    actionType: buttonType,
                    url: sourceUrl
                };
            }

            console.log('EditGMBCampaignPost Request body:', requestBody);
            await updateCampaignPostDetailbyId(campaignId, postId, type, requestBody);
            console.log('GMB Post updated successfully');

            // Revoke the local preview URL to free memory
            if (mediaPreview && mediaPreview.startsWith('blob:')) {
                URL.revokeObjectURL(mediaPreview);
            }

            // Update original data after successful save
            setOriginalData({
                imageData: finalMediaUrl,
                sourceUrl,
                buttonType,
                previewtext,
                postDate,
                postTime,
                timezone
            });

            // Clear uploaded file since it's now saved
            setUploadedFile(null);
            setMediaPreview(null);

        } catch (error) {
            console.error('Error updating GMB post:', error);
        } finally {
            setIsSaving(false);
            navigate(-1); // Navigate back after saving
        }
    };

    // Render media content for LEFT PANEL (editing panel) - uploaded media or existing sourceUrl
    const renderLeftPanelMedia = () => {
        // Show uploaded media first priority
        if (mediaPreview) {
            return mediaType === 'Image' ? (
                <img
                    src={mediaPreview}
                    alt="Uploaded Media"
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            ) : (
                <video
                    src={mediaPreview}
                    controls
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            );
        }

        // Show existing sourceUrl (imageData) if available
        if (imageData) {
            return mediaType === 'Image' ? (
                <img
                    src={imageData}
                    alt="Existing Media"
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            ) : (
                <video
                    src={imageData}
                    controls
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            );
        }

        // Default fallback for left panel
        return (
            <div className="text-center">
                <div className="graphik-reg">
                    {type === 'VIDEO' ? 'AI VIDEO' : 'AI IMAGE/VIDEO'}
                </div>
            </div>
        );
    };

    // Render media content for RIGHT PANEL (preview panel) - uploaded + API content
    const renderPreviewPanelMedia = () => {
        // First priority: show uploaded media
        if (mediaPreview) {
            return mediaType === 'Image' ? (
                <img
                    src={mediaPreview}
                    alt="Uploaded Media"
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            ) : (
                <video
                    src={mediaPreview}
                    controls
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            );
        }

        if (imageData) {
            // Determine media type for API content
            let apiMediaType = 'Image'; // Default

            if (post?.media?.mediaFormat === 'VIDEO') {
                apiMediaType = 'Video';
            } else if (post?.media?.mediaFormat === 'PHOTO') {
                apiMediaType = 'Image';
            } else {
                const url = imageData.toLowerCase();
                if (url.includes('.mp4') || url.includes('.mov') || url.includes('.avi') || url.includes('.webm')) {
                    apiMediaType = 'Video';
                }
            }

            return apiMediaType === 'Image' ? (
                <img
                    src={imageData}
                    alt="Generated Image"
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            ) : (
                <video
                    src={imageData}
                    controls
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            );
        }

        // Default fallback
        return (
            <div className="text-center">
                <div className="graphik-reg">No Media</div>
            </div>
        );
    };

    // Show skeleton loader while fetching data
    if (isLoading) {
        return <EditGMBCampaignPostSkeletonLoader />;
    }


    const regeneratePostContent = async () => {
        setIsGenerating(true);
        try {
            const response = await generatePostContent(previewtext);
            if(response){
                setPreviewtext(response);
            }
        } finally {
            setIsGenerating(false);
        }
    }

    // Editor view with Back button
    if (showEditor) {
        return (
            <div>
                <div className="c-primary cursor-pointer dflexCenter my-2 d-inline-block" onClick={() => setShowEditor(false)}>
                    <div className="f20 graphik-reg d-inline-block"><IoChevronBackOutline /> </div>
                    <div className="f16 graphik-medium d-inline-block"> Back</div>
                </div>
                <div>
                    <CreativeEditorSDKComponent
                        socialStrategyCampaignId={campaignId}
                        initialMediaUrl={(mediaPreview || imageData) || ""}
                        initialMediaType={mediaType === "Image" ? "IMAGE" : mediaType === "Video" ? "VIDEO" : undefined}
                        onExportBlob={(file) => {
                            const blobUrl = URL.createObjectURL(file);
                            setUploadedFile(file);
                            setMediaPreview(blobUrl);
                            setImageData(blobUrl);
                            setShowEditor(false);
                        }}
                    />
                </div>
            </div>
        );
    }

    return (
        <div>
            <Row>
                <Col md={12}>
                    <div className="c-primary cursor-pointer dflexCenter my-2" onClick={handleBackToMain}>
                        <div className="f20 graphik-reg"><IoChevronBackOutline /> </div>
                        <div className="f16 graphik-medium"> Back To Campaign</div>
                    </div>
                </Col>
                <Col md={12}>
                    <div>
                        <div className="d-flex py-2 gap-2">
                            <Col md={6} className={Styles.leftPanel}>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <Heading variant="heading4" label="Image/Video" />
                                    <div className="d-flex align-items-center gap-2">
                                    <button type="button" className="c-primary f16 cursor-pointer border-0 bg-transparent" onClick={() => setShowEditor(true)}>Open Editor</button>
                                    <OverlayTrigger placement="bottom" overlay={<Tooltip id="upload-tooltip">Upload your own</Tooltip>}>
                                        <span className="c-primary cursor-pointer" onClick={handleUploadClick}><BsUpload /></span>
                                    </OverlayTrigger>
                                    <input
                                        type="file"
                                        accept="image/*,video/*"
                                        ref={fileInputRef}
                                        style={{ display: 'none' }}
                                        onChange={handleFileChange}
                                    />
                                    </div>
                                </div>
                                <div className={Styles.wrapper}>
                                    <div className={Styles.leftBox}>
                                        <div className={`position-relative border rounded-3 mb-3 ${Styles.aiImageContainer}`}>
                                            {(mediaPreview || uploadedMediaUrl) && (
                                                <BsX
                                                    className="position-absolute top-0 end-0 m-2 cursor-pointer bg-black rounded-circle"
                                                    onClick={handleRemove}
                                                />
                                            )}
                                            <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                                                {renderLeftPanelMedia()}
                                            </div>
                                        </div>
                                    </div>
                                    <div className={Styles.rightBox}>
                                        <textarea
                                            rows={6}
                                            placeholder="What would you like to change?"
                                            className={`${Styles.textarea} ${Styles.noFocusOutline} graphik-reg`}
                                        />
                                    </div>
                                </div>
                                <div className="d-flex justify-content-between align-items-center">
                                    <Heading variant="heading4" label="Text" />
                                    <button className="c-primary" onClick={regeneratePostContent} disabled={isGenerating}>{isGenerating ? 'Generating...' : 'Generate'}</button>
                                </div>
                                <div className={Styles.belowBox}>
                                    <textarea
                                        rows={6}
                                        value={previewtext}
                                        onChange={(e) => setPreviewtext(e.target.value)}
                                        placeholder="Lorem ipsum dolor sit amet..."
                                        className={`${Styles.textarea} ${Styles.noFocusOutline} graphik-reg`}
                                    />
                                </div>
                                <div className="d-flex flex-wrap gap-3 mt-4">
                                    <Form.Control
                                        type="date"
                                        value={postDate}
                                        onChange={(e) => setPostDate(e.target.value)}
                                        className={`p-2 bg-light graphik-reg f14 rounded-2 border-0 ${Styles.noFocusOutline}`}
                                        style={{ width: 'auto' }}
                                    />
                                    <Form.Control
                                        type="time"
                                        value={postTime}
                                        onChange={(e) => setPostTime(e.target.value)}
                                        className={`p-2 bg-light graphik-reg f14 rounded-2 border-0 ${Styles.noFocusOutline}`}
                                        style={{ width: 'auto' }}
                                    />
                                    <Form.Select
                                        value={timezone}
                                        onChange={(e) => setTimezone(e.target.value)}
                                        className={`p-2 graphik-reg f14 bg-light rounded-2 border-0 ${Styles.noFocusOutline}`}
                                        style={{ width: '90px' }}
                                    >
                                        <option value="EST">EST</option>
                                        <option value="PST">PST</option>
                                        <option value="CST">CST</option>
                                        <option value="MST">MST</option>
                                        <option value="GMT">GMT</option>
                                    </Form.Select>
                                </div>
                                <div className="mt-4">
                                    <Heading variant="heading4" label="Add a button" className="mb-2" />
                                    <Form.Select
                                        value={buttonType}
                                        onChange={(e) => setButtonType(e.target.value)}
                                        className={`p-2 graphik-reg f14 bg-light rounded-2 border-0 ${Styles.noFocusOutline}`}
                                        style={{ width: '200px' }}
                                    >
                                        <option value="None">None</option>
                                        <option value="BOOK">Book</option>
                                        <option value="ORDER">Order online</option>
                                        <option value="SHOP">Buy</option>
                                        <option value="LEARN_MORE">Learn more</option>
                                        <option value="SIGN_UP">Sign up</option>
                                        <option value="CALL">Call now</option>
                                    </Form.Select>
                                </div>
                                {buttonType !== 'None' && (
                                    <div className="mt-4">
                                        <Heading variant="heading4" label="Source url" className="mb-2" />
                                        <Form.Control
                                            type="text"
                                            value={sourceUrl}
                                            onChange={(e) => setSourceUrl(e.target.value)}
                                            placeholder="https://example.com"
                                            className={`p-2 graphik-reg f14 bg-light rounded-2 border-0 ${Styles.noFocusOutline}`}
                                        />
                                    </div>
                                )}
                            </Col>
                            <Col md={6} className={Styles.rightPanel}>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <Heading variant="heading4" label="Preview" />
                                    <OverlayTrigger placement="bottom" overlay={<Tooltip id="upload-tooltip">See Preview</Tooltip>}>
                                        <span className="c-primary cursor-pointer" onClick={handleShowPreview}><BsArrowsFullscreen /></span>
                                    </OverlayTrigger>
                                </div>
                                <div className="d-flex justify-content-center align-items-center gap-0 flex-wrap mb-3">
                                    {availablePlatforms.map((platformObj, i) => {
                                        const isSelected = platforms.some(p => p.name === platformObj.name);
                                        const Icon = platformObj.icon;
                                        return (
                                            <div key={platformObj.name} className="d-flex align-items-center">
                                                <button onClick={() => setPlatforms(prev =>
                                                    isSelected
                                                        ? prev.filter(p => p.name !== platformObj.name)
                                                        : [...prev, platformObj]
                                                )}>
                                                    <Icon className={`${isSelected ? Styles.iconSelected : Styles.iconUnselected}`} />
                                                </button>
                                                {i !== availablePlatforms.length - 1 && (<div className={Styles.separatorIcon} />)}
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className={Styles.CompanyImgPreview}>
                                    <div className="mb-3 dflexCenter gap-3 mt-2">
                                        <div className="rounded-circle bg-secondary" style={{ width: 40, height: 40 }} />
                                        <div className="text-muted small mt-1">Company</div>
                                    </div>
                                    <div className={Styles.previewWrapper}>
                                        <div className={Styles.RightleftBox}>
                                            <div className={`position-relative border rounded-3 mb-3 ${Styles.previewAiImageContainer}`}>
                                                <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                                                    {renderPreviewPanelMedia()}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="graphik-reg mb-3">{previewtext}</div>
                                </div>
                                <Button
                                    label="Save Changes"
                                    variant="filled"
                                    size="large"
                                    className="f14 graphik-reg c-white mt-3"
                                    onClick={handleSaveChanges}
                                    isLoading={isSaving}
                                    disable={!hasChanges()} // Disable when no changes
                                />
                            </Col>
                            <CampaignPostPreviewModal
                                opendia={showEditModal}
                                handleClosedia={() => setShowEditModal(false)}
                                platform={platforms}
                                previewtext={previewtext}
                                mediaPreview={mediaPreview}
                                mediaType={mediaType}
                                imageData={imageData}
                                type={type}
                            />
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default EditGMBCampaignPost