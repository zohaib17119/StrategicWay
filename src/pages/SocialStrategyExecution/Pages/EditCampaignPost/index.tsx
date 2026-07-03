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
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { formatDateToUtcISOString } from "src/business/Campaign";
import EditCampaignPostSkeletonLoader from "src/components/SkeltonLoaders/EditCampaignPostSkeletonLoader";
import CreativeEditorSDKComponent from "src/components/CreativeEditorSDKComponent";
import { generatePostContent } from "src/utils/SocialMediaFunc";
import { toast } from "react-toastify";

const EditCampaignPost = () => {
    const params = useParams();
    const [param] = useSearchParams()
    const campaignId = params.id;
    const postId = params.postid;
    const type = param.get("type")
    const campaignTypeParam = param.get("campaignType");
    const isMetaAdCampaignEdit = campaignTypeParam === "META_AD_CAMPAIGN";
    const navigate = useNavigate();
    const [imageData, setImageData] = useState("");
    const { user } = useAuth()
    const businessId: string = user.businessId
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [uploadedFile, setUploadedFile] = useState<File>(null);
    const [uploadedFileObjUrl, setUploadedFileObjUrl] = useState<string | null>(null);
    const [timezone, setTimezone] = useState<string>('EST');
    const [previewtext, setPreviewtext] = useState<string>('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua');
    const [showEditModal, setShowEditModal] = useState(false);
    const [platforms, setPlatforms] = useState([]);
    const [showEditor, setShowEditor] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [boostThisPost, setBoostThisPost] = useState(false);
    const [postAsAd, setPostAsAd] = useState(false);
    const [linkPostUrl, setLinkPostUrl] = useState("");
    const [metaPostOptionsError, setMetaPostOptionsError] = useState("");
    const { getCampaignPostDetailbyId, updateCampaignPostDetailbyId, store: { post, status } } = useSocialStrategy(null);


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

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setUploadedFile(file)
        const localPreviewURL = URL.createObjectURL(file);
        setUploadedFileObjUrl(localPreviewURL);
       
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemove = () => {
        setUploadedFileObjUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    // Fetch initial post data
    useEffect(() => {
        if (!campaignId || !postId || !type) return;
        getCampaignPostDetailbyId(campaignId, postId, type);
    }, [campaignId, postId, type]);



    const isVideoType = type === 'VIDEO' || type === 'UGC' || type === 'IMAGE_TO_VIDEO';

    // Handle IMAGE / VIDEO / UGC data loading (for video: prefer url then video key)
    useEffect(() => {
        if (type === 'IMAGE' && post?.image) {
            setImageData(post.image);
        }
        if (isVideoType && (post?.url || post?.video)) {
            setImageData(post.url || post.video);
        }
    }, [post, type, isVideoType]);

    // Set post content and date/time
    useEffect(() => {
        if (post?.content) {
            setPreviewtext(post.content);
        }
        if (post?.datetime) {
            setSelectedDate(new Date(post?.datetime))
        }
        if (post?.region) {
            setTimezone(post.region);
        }
    }, [post]);

    useEffect(() => {
        if (!isMetaAdCampaignEdit || !post) return;
        setBoostThisPost(Boolean(post.boostPost));
        setPostAsAd(Boolean(post.postAsAd));
        setLinkPostUrl(String(post.linkPostUrl ?? post.linkPostToWebpage ?? ""));
    }, [post, isMetaAdCampaignEdit]);

    // Function to check if there are any changes
    const hasChanges = () => {
        if (!post) return false;
        const currentMediaUrl = imageData;
        const postMediaUrl = post?.image ? post.image : (isVideoType ? (post?.url || post?.video) : post?.url);
        const metaChanged =
            isMetaAdCampaignEdit &&
            (boostThisPost !== Boolean(post.boostPost) ||
                postAsAd !== Boolean(post.postAsAd) ||
                (linkPostUrl.trim() || "") !==
                    String(post.linkPostUrl ?? post.linkPostToWebpage ?? "").trim());
        return (
            previewtext !== post.content ||
            formatDateToUtcISOString(selectedDate) !== formatDateToUtcISOString(post.datetime) ||
            timezone !== post.region ||
            currentMediaUrl !== postMediaUrl ||
            metaChanged
        );
    };

    const handleBackToMain = () => {
        navigate(-1);
    };

    const handleSaveChanges = async () => {
        const hasChangesInPost = hasChanges();
        if (!hasChangesInPost) return;
        if (isMetaAdCampaignEdit) {
            if (!boostThisPost && !postAsAd) {
                setMetaPostOptionsError("Select at least one post option.");
                toast.error("Select at least one post option (Boost or Post as ad).");
                return;
            }
            setMetaPostOptionsError("");
        }
        try {
            const finalMediaUrl = imageData;
            let requestBody: any = {
                id: parseInt(postId),
                content: previewtext,
                datetime: formatDateToUtcISOString(selectedDate),
                region: timezone,
                isPosted: post?.isPosted || false
            };
            
            let uploadedFileAzureUrl = null
            if (uploadedFile && uploadedFileObjUrl) {
                const currentYearMonth = getCurrentYearMonth();
                const { data } = await uploadToS3(
                    uploadedFile,
                    `social-strategy/businessId:${businessId}/${currentYearMonth}_${uploadedFile.name}`
                );
                uploadedFileAzureUrl = data?.source
            }

            if (type === 'IMAGE') {
                requestBody = {
                    ...requestBody,
                    image: uploadedFileAzureUrl || finalMediaUrl || post?.image
                };
            }
            if (type === 'VIDEO' || type === 'UGC' || type === 'IMAGE_TO_VIDEO') {
                const videoUrl = uploadedFileAzureUrl || post?.url || post?.video;
                requestBody = {
                    ...requestBody,
                    video: post?.video,
                    url: videoUrl
                };
            }

            if (isMetaAdCampaignEdit) {
                requestBody.boostPost = boostThisPost;
                requestBody.postAsAd = postAsAd;
                requestBody.linkPostUrl = linkPostUrl.trim() || "";
            }

            console.log('EditCampaignPost Request body:', requestBody);
            const response = await updateCampaignPostDetailbyId(
                campaignId,
                postId,
                type,
                requestBody,
                isMetaAdCampaignEdit ? "META_AD_CAMPAIGN" : "POST_CAMPAIGN"
            );
            if(response?.payload?.statusCode === "10000"){
                await getCampaignPostDetailbyId(campaignId, postId, type);
                setUploadedFileObjUrl(null);
            }

        } catch (error) {
            console.error('Error updating post:', error);
        } finally {
        }
    };

    // Render media content for LEFT PANEL (editing panel) - only uploaded media
    const renderLeftPanelMedia = () => {
        // Show uploaded media or existing post media in left panel
        if (type === 'IMAGE' && (uploadedFileObjUrl || post?.image)) {
            return (
                <img
                    src={uploadedFileObjUrl || post?.image}
                    alt="Uploaded Media"
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            )
        }
        if ((type === 'VIDEO' || type === 'UGC' || type === 'IMAGE_TO_VIDEO') && (uploadedFileObjUrl || post?.url || post?.video)) {
            return (
                <video
                    src={uploadedFileObjUrl || post?.url || post?.video}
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
                    {type === 'VIDEO' ? 'AI VIDEO' : type === 'UGC' ? 'UGC VIDEO' : type === 'IMAGE_TO_VIDEO' ? 'Image to Video' : 'AI IMAGE'}
                </div>
            </div>
        );
    };

    // Render media content for RIGHT PANEL (preview panel) - uploaded + API content
    const renderPreviewPanelMedia = () => {
        // First priority: show uploaded media or existing post media
        if (type === 'IMAGE' && (uploadedFileObjUrl || post?.image)) {
            return (
                <img
                    src={uploadedFileObjUrl || post?.image}
                    alt="Uploaded Media"
                    className="img-fluid rounded"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
            )
        }
        if ((type === 'VIDEO' || type === 'UGC' || type === 'IMAGE_TO_VIDEO') && (uploadedFileObjUrl || post?.url || post?.video)) {
            return (
                <video
                    src={uploadedFileObjUrl || post?.url || post?.video}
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

    if (status === "pending") {
        return <EditCampaignPostSkeletonLoader />;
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
                        initialMediaUrl={
                            type === "IMAGE"
                                ? (uploadedFileObjUrl || post?.image || "")
                                : (uploadedFileObjUrl || post?.url || post?.video || "")
                        }
                        initialMediaType={type === "IMAGE" ? "IMAGE" : (type === "VIDEO" || type === "UGC" || type === "IMAGE_TO_VIDEO") ? "VIDEO" : undefined}
                        onExportBlob={(file) => {
                            const blobUrl = URL.createObjectURL(file);
                            setUploadedFile(file);
                            setUploadedFileObjUrl(blobUrl);
                            setImageData(blobUrl);
                            setShowEditor(false);
                        }}
                    />
                </div>
            </div>
        );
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
                                        accept={type === "IMAGE" ? "image/*" : "video/*"}
                                        ref={fileInputRef}
                                        style={{ display: 'none' }}
                                        onChange={handleFileChange}
                                    />
                                    </div>
                                </div>
                                <div className={Styles.wrapper}>
                                    <div className={Styles.leftBox}>
                                        <div className={`position-relative border rounded-3 mb-3 ${Styles.aiImageContainer}`}>
                                            {uploadedFileObjUrl && (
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
                                    <div className="f20 graphik-reg border-Bottom-for-Tag">
                                        <DatePicker
                                            selected={selectedDate}
                                            onChange={(date: Date | null) => setSelectedDate(date || new Date())}
                                            showTimeSelect
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            dateFormat="MMMM d, yyyy h:mm aa"
                                            className={`${Styles.datePickerSocialStrategy} form-control`}
                                        />
                                    </div>
                                    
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
                                {isMetaAdCampaignEdit && (
                                    <div className={Styles.metaPostSection}>
                                        <div className={Styles.metaPostSectionTitle}>Post Options</div>
                                        <Form.Check
                                            type="checkbox"
                                            id="meta-boost-post"
                                            className="graphik-reg f14 mb-2"
                                            label="Boost this post"
                                            checked={boostThisPost}
                                            onChange={(e) => {
                                                setBoostThisPost(e.target.checked);
                                                setMetaPostOptionsError("");
                                            }}
                                        />
                                        <Form.Check
                                            type="checkbox"
                                            id="meta-post-as-ad"
                                            className="graphik-reg f14 mb-2"
                                            label="Post as ad"
                                            checked={postAsAd}
                                            onChange={(e) => {
                                                setPostAsAd(e.target.checked);
                                                setMetaPostOptionsError("");
                                            }}
                                        />
                                        {metaPostOptionsError ? (
                                            <div className={Styles.metaFieldError}>{metaPostOptionsError}</div>
                                        ) : null}
                                        <div className={`${Styles.metaPostSectionTitle} mt-3`}>
                                            Link Post to Webpage <span className="graphik-reg f14 c-gray">(optional)</span>
                                        </div>
                                        <Form.Control
                                            type="url"
                                            className={Styles.metaLinkInput}
                                            placeholder="www.url.com"
                                            value={linkPostUrl}
                                            onChange={(e) => setLinkPostUrl(e.target.value)}
                                        />
                                    </div>
                                )}
                            </Col>
                            <Col md={6} className={Styles.rightPanel}>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <Heading variant="heading4" label="Preview" />
                                    <OverlayTrigger placement="bottom" overlay={<Tooltip id="upload-tooltip">See Preview</Tooltip>}>
                                        <span className="c-primary cursor-pointer" onClick={() => setShowEditModal(!showEditModal)}><BsArrowsFullscreen /></span>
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
                                    isLoading={status === "pending"}
                                    disable={status === "pending"}
                                />
                            </Col>
                            <CampaignPostPreviewModal
                                opendia={showEditModal}
                                handleClosedia={() => setShowEditModal(false)}
                                platform={platforms}
                                previewtext={previewtext}
                                mediaPreview={uploadedFileObjUrl}
                                mediaType={type === "IMAGE" ? "Image" : "Video"}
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

export default EditCampaignPost