import { Col, Row, Tab, Tabs } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import RobiDataAnalyze from "src/components/Essity/RobiButton";
import Button from "src/components/common/Button";
import { useEffect, useRef, useState } from 'react';
import SocialMediaCampaignList from "../../components/SocialMediaCampaignList";
import { Ad_Campaign_Prompt, fileTypeMapping, Image_Quotes_Prompt, platformIconMapping, Recognition_Stories_Prompt, Recruitment_Campaign_Prompt, UGC_AVATAR_OPTIONS } from "src/constants/SocialStrategyEngine";
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import { SocialStrategyContentType, SocialStrategyAccounts, SocialStrategyMediaType } from "src/enums/socialStrategyEnum";
import PaginationComponent from "src/components/Pagination";
import DeleteSocialStrategyModal from "src/components/Modals/DeleteSocialStrategyModal";
import IconButton from "src/components/common/IconButton";
import FileUploader from "src/components/common/Form/FileUploader";
import SelectOne, { ISelectOneOption } from "src/components/common/Form/SelectOne";
import { FiLock, FiRefreshCw } from "react-icons/fi";
import { HiMiniXMark } from "react-icons/hi2";
import { imageTypes } from "src/utils/fileextenions";
import { uploadMultipleAttachmentsToServer } from "src/utils/s3";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAppSelector } from "src/store";
import MetaAdCampaignSettings, {
    type MetaAdSettingErrors,
} from "src/components/MetaAdCampaignSettings";
import { INITIAL_META_AD_SETTING, type MetaAdSetting } from "src/types/metaAdCampaign";

interface Validation {
    value: any;
    message: string;
}

interface Validations {
    fileTypes: Validation,
    platforms: Validation,
    prompt: Validation,
}

interface ErrorMessages {
    [key: string]: { message: string };
}
const campaignOptions = [
    "Ad Campaign",
    "Recognition Stories",
    "Recruitment Campaign",
    "Image + Quotes"
];

const isMetaAdPlatform = (p: SocialStrategyAccounts): boolean =>
    p === SocialStrategyAccounts.FACEBOOK || p === SocialStrategyAccounts.INSTAGRAM;

const SocialStrategyExecution = () => {
    const { user: currentUser } = useAuth();
    const limit = 8;
    const [status, setStatus] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(1);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [SelectedSocialCampaign, setSelectedSocialCampaign] = useState(null);
    const { postSocialStrategyCampaign, fetchConnectedSocialAccounts, getAllSocialCampaign, getAllPerformanceGoals, store: { total, socialAccountConnections, performanceGoals } } = useSocialStrategy(null);
    const { getWorkspacesForDropdown } = useWorkspace();
    const dropdownWorkspaces = useAppSelector((state) => state.Workspace?.dropdownWorkspaces || []);
    const [CampaignPostData, setCampaignPostData] = useState({
        selectedMediaOptions: [] as SocialStrategyMediaType[],
        platforms: [] as SocialStrategyAccounts[],
        prompt: "",
        option: "",
        performanceGoal: null as { _id: string; title?: string; name?: string } | null,
    });
    const [selectedWorkspace, setSelectedWorkspace] = useState<{ _id: string; name?: string; title?: string } | null>(null);
    const [imageToVideoFiles, setImageToVideoFiles] = useState<{ file: File; previewUrl: string }[]>([]);
    const [selectedUgcAvatar, setSelectedUgcAvatar] = useState<{ _id: string; title: string } | null>(null);
    const [metaAdSetting, setMetaAdSetting] = useState<MetaAdSetting>(INITIAL_META_AD_SETTING);
    const [metaAdSettingErrors, setMetaAdSettingErrors] = useState<MetaAdSettingErrors>({});
    const metaAdSettingsSectionRef = useRef<HTMLDivElement>(null);

    const hasMetaPlatform =
        CampaignPostData.platforms.includes(SocialStrategyAccounts.FACEBOOK) ||
        CampaignPostData.platforms.includes(SocialStrategyAccounts.INSTAGRAM);
    const showMetaAdSettings = hasMetaPlatform && CampaignPostData.option === "Ad Campaign";

    const imageAcceptExtension = imageTypes.map((ext) => `.${ext}`).join(",");

    const handleImageToVideoFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        e.target.value = "";
        const existingKeys = new Set(imageToVideoFiles.map(({ file }) => file.name + file.size));
        const imageOnly = files.filter((f) => {
            const ext = (f.name.split(".").pop() || "").toLowerCase();
            if (!imageTypes.includes(ext)) return false;
            const key = f.name + f.size;
            if (existingKeys.has(key)) return false;
            existingKeys.add(key);
            return true;
        });
        const newEntries = imageOnly.map((file) => ({ file, previewUrl: URL.createObjectURL(file) }));
        setImageToVideoFiles((prev) => [...prev, ...newEntries]);
        clearErrorForField("imageToVideoFiles");
    };

    const handleRemoveImageToVideoFile = (index: number) => {
        setImageToVideoFiles((prev) => {
            const next = [...prev];
            URL.revokeObjectURL(next[index].previewUrl);
            next.splice(index, 1);
            return next;
        });
    };

    // contentType: TEXT_TO_IMAGE → IMAGE; VIDEO if TEXT_TO_VIDEO, IMAGE_TO_VIDEO or UGC selected (UGC sends as VIDEO only)
    const getContentTypeFromMediaOptions = (options: SocialStrategyMediaType[]): SocialStrategyContentType[] => {
        const types: SocialStrategyContentType[] = [];
        if (options.includes(SocialStrategyMediaType.TEXT_TO_IMAGE)) types.push(SocialStrategyContentType.IMAGE);
        const hasVideo = options.includes(SocialStrategyMediaType.TEXT_TO_VIDEO) || options.includes(SocialStrategyMediaType.IMAGE_TO_VIDEO) || options.includes(SocialStrategyMediaType.UGC);
        if (hasVideo) types.push(SocialStrategyContentType.VIDEO);
        return types;
    };

    const [Loading, setLoading] = useState(false);

    const [errors, setErrors] = useState<ErrorMessages>({
        fileTypes: { message: "" },
        platforms: { message: "" },
        prompt: { message: "" },
        ugcAvatar: { message: "" },
        imageToVideoFiles: { message: "" },
        performanceGoal: { message: "" },
        workspace: { message: "" },
    });

    // Function to check if a platform is connected
    const isPlatformConnected = (platform: SocialStrategyAccounts): boolean => {
        if (!socialAccountConnections) return false;

        // Map SocialStrategyAccounts enum values to socialAccountConnections keys
        const platformKeyMap = {
            [SocialStrategyAccounts.FACEBOOK]: 'facebook',
            [SocialStrategyAccounts.INSTAGRAM]: 'instagram',
            [SocialStrategyAccounts.LINKEDIN]: 'linkedin',
            [SocialStrategyAccounts.TIKTOK]: 'tiktok',
            [SocialStrategyAccounts.YOUTUBE]: 'youtube',
            [SocialStrategyAccounts.THREADS]: 'threads',
            [SocialStrategyAccounts.TWITTER]: 'twitter',
            [SocialStrategyAccounts.PINTEREST]: 'pinterest',
            [SocialStrategyAccounts.GMB]: 'gmb',
        };

        const platformKey = platformKeyMap[platform];
        if (!platformKey) return false;

        const platformData = socialAccountConnections[platformKey];
        return platformData && platformData.access_token;
    };

    const clearErrorForField = (field: keyof typeof errors) => {
        setErrors((prev) => ({
            ...prev,
            [field]: { message: "" },
        }));
    };

    const getValidations = (): Validations => ({
        fileTypes: {
            value: CampaignPostData.selectedMediaOptions,
            message: "Please Select At least One File Type",
        },
        platforms: {
            value: CampaignPostData.platforms,
            message: "Please Select At least One Platform",
        },
        prompt: {
            value: CampaignPostData.prompt,
            message: "Please Enter the Robi Prompt",
        },
    });

    const validateForm = (): { invalid: boolean; metaErrors: MetaAdSettingErrors } => {
        const validations = getValidations();
        const newErrors: ErrorMessages = { ...errors };

        Object.keys(validations).forEach((field) => {
            const val = validations[field].value;

            const isEmpty =
                val == null ||
                (Array.isArray(val) && val.length === 0) ||
                (typeof val === "string" && (!val.trim() || val.trim() === "<p><br></p>"));

            newErrors[field] = {
                message: isEmpty ? validations[field].message : "",
            };
        });

        if (CampaignPostData.selectedMediaOptions.includes(SocialStrategyMediaType.UGC) && !selectedUgcAvatar) {
            newErrors.ugcAvatar = { message: "Please select an avatar" };
        } else {
            newErrors.ugcAvatar = { message: "" };
        }

        if (CampaignPostData.selectedMediaOptions.includes(SocialStrategyMediaType.IMAGE_TO_VIDEO) && imageToVideoFiles.length === 0) {
            newErrors.imageToVideoFiles = { message: "Please upload at least one image" };
        } else {
            newErrors.imageToVideoFiles = { message: "" };
        }

        if (!CampaignPostData.performanceGoal?._id) {
            newErrors.performanceGoal = { message: "Please select a campaign objective" };
        } else {
            newErrors.performanceGoal = { message: "" };
        }

        if (!selectedWorkspace?._id) {
            newErrors.workspace = { message: "Please select a workspace" };
        } else {
            newErrors.workspace = { message: "" };
        }

        let metaErrors: MetaAdSettingErrors = {};
        if (showMetaAdSettings) {
            const m: MetaAdSettingErrors = {};
            if (!metaAdSetting.campaignName.trim()) {
                m.campaignName = "Please enter a campaign name";
            }
            const budgetNum = parseFloat(metaAdSetting.budget);
            if (!metaAdSetting.budget.trim() || Number.isNaN(budgetNum) || budgetNum < 0) {
                m.budget = "Please enter a valid budget";
            }
            if (!metaAdSetting.campaignObjectives?.length) {
                m.campaignObjectives = "Please select at least one campaign objective";
            }
            if (!metaAdSetting.audienceType) {
                m.audienceType = "Please select an audience option";
            }
            metaErrors = m;
            setMetaAdSettingErrors(m);
        } else {
            setMetaAdSettingErrors({});
        }

        setErrors(newErrors);

        const hasOtherErrors = Object.values(newErrors).some((e) => e.message);
        const hasMetaErrors = Object.keys(metaErrors).length > 0;
        return { invalid: hasOtherErrors || hasMetaErrors, metaErrors };
    };

    const handleFileTypeChange = (optionId: SocialStrategyMediaType) => {
        const option = fileTypeMapping.find((el) => el.id === optionId);
        if (!option) return;

        setCampaignPostData((prev) => {
            const alreadySelected = prev.selectedMediaOptions.includes(optionId);
            const updated = alreadySelected
                ? prev.selectedMediaOptions.filter((id) => id !== optionId)
                : [...prev.selectedMediaOptions, optionId];
            return { ...prev, selectedMediaOptions: updated };
        });
        if (optionId === SocialStrategyMediaType.UGC) {
            setSelectedUgcAvatar(null);
        }
        clearErrorForField("fileTypes");
    };

    const handlePlatformChange = (platform: SocialStrategyAccounts) => {
        if (CampaignPostData.option === "Ad Campaign" && !isMetaAdPlatform(platform)) {
            return;
        }
        // Check if platform is connected before allowing selection
        if (!isPlatformConnected(platform)) {
            return;
        }

        setCampaignPostData((prev) => {
            const alreadySelected = prev.platforms.includes(platform);
            const updatedPlatforms = alreadySelected
                ? prev.platforms.filter((item) => item !== platform)
                : [...prev.platforms, platform];
            return { ...prev, platforms: updatedPlatforms };
        });
        clearErrorForField("platforms");
    };

    const campaignPromptMap: Record<string, string> = {
        "Ad Campaign": Ad_Campaign_Prompt,
        "Recognition Stories": Recognition_Stories_Prompt,
        "Recruitment Campaign": Recruitment_Campaign_Prompt,
        "Image + Quotes": Image_Quotes_Prompt
    };

    const handleCampaignBtnClick = (option: string) => {
        setCampaignPostData((prev) => {
            const next = {
                ...prev,
                option,
                prompt: campaignPromptMap[option] || "",
            };
            if (option === "Ad Campaign") {
                next.platforms = prev.platforms.filter((p) => isMetaAdPlatform(p));
            }
            return next;
        });
        clearErrorForField("prompt");
    };

    const handlePromptChange = (val: string) => {
        setCampaignPostData((prev) => ({ ...prev, prompt: val }));
        clearErrorForField("prompt");
    };

    const HandleCreateCampaignPost = async () => {
        const { invalid, metaErrors } = validateForm();
        if (invalid) {
            const metaMessages = Object.values(metaErrors).filter(Boolean);
            if (metaMessages.length > 0) {
                toast.error(
                    metaMessages.length === 1
                        ? metaMessages[0]
                        : `Meta campaign settings: ${metaMessages.join(" · ")}`,
                    { autoClose: 8000 }
                );
                window.setTimeout(() => {
                    metaAdSettingsSectionRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    });
                }, 50);
            }
            return;
        }

        setLoading(true);
        try {
            const isMetaAdFlow =
                CampaignPostData.platforms.includes(SocialStrategyAccounts.FACEBOOK) ||
                CampaignPostData.platforms.includes(SocialStrategyAccounts.INSTAGRAM);
            const isMetaAdCampaign = isMetaAdFlow && CampaignPostData.option === "Ad Campaign";

            const body: Record<string, unknown> = {
                prompt: CampaignPostData.prompt.trim(),
                contentType: getContentTypeFromMediaOptions(CampaignPostData.selectedMediaOptions),
                mediaType: CampaignPostData.selectedMediaOptions,
                socialAccounts: CampaignPostData.platforms,
                type: isMetaAdCampaign ? "META_AD_CAMPAIGN" : "POST_CAMPAIGN",
            };
            if (isMetaAdCampaign) {
                body.metaAdSetting = {
                    campaignName: metaAdSetting.campaignName.trim(),
                    budget: parseFloat(metaAdSetting.budget),
                    campaignObjective: [...metaAdSetting.campaignObjectives],
                    isSpecialCategory: metaAdSetting.isSpecialCategory,
                    audienceType: metaAdSetting.audienceType,
                    isEUTarget: metaAdSetting.isEUTarget,
                };
            }
            if (CampaignPostData.performanceGoal?._id) {
                body.performanceGoalId = CampaignPostData.performanceGoal._id;
            }
            if (selectedWorkspace?._id) {
                body.workspaceId = selectedWorkspace._id;
            }
            if (CampaignPostData.selectedMediaOptions.includes(SocialStrategyMediaType.UGC) && selectedUgcAvatar?._id) {
                body.ugcAvatarName = selectedUgcAvatar._id;
            }
            if (imageToVideoFiles.length > 0) {
                const imageUploadPath = `businessId:${currentUser?.businessId}/social-strategy/images`;
                const filesToUpload = imageToVideoFiles.map(({ file }) => file);
                const uploadedImages = await uploadMultipleAttachmentsToServer(filesToUpload, imageUploadPath);
                if (uploadedImages.length > 0) {
                    body.uploadedImagesUrls = uploadedImages.map(({ url }) => url);
                } else {
                    toast.error("Failed to upload images");
                    return;
                }
            }

            const { payload } = await postSocialStrategyCampaign(body);

            if (payload?.status === 200) {
                await getAllSocialCampaign({ page: 1, limit: limit, query: "" });
                setCampaignPostData({
                    selectedMediaOptions: [],
                    option: "",
                    platforms: [],
                    prompt: "",
                    performanceGoal: null,
                });
                setSelectedWorkspace(null);
                setImageToVideoFiles((prev) => {
                    prev.forEach(({ previewUrl }) => URL.revokeObjectURL(previewUrl));
                    return [];
                });
                setSelectedUgcAvatar(null);
                setMetaAdSetting(INITIAL_META_AD_SETTING);
                setMetaAdSettingErrors({});
            }
        } catch (error) {
            console.error("Error creating campaign:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCampaigns = async () => {
        await getAllSocialCampaign({ page: currentPage, limit: limit, query: status === "ALL" ? "" : status });
    };

    const performanceData: ISelectOneOption[] = (performanceGoals as { result?: ISelectOneOption[] })?.result || [];

    useEffect(() => {
        fetchCampaigns();
        fetchConnectedSocialAccounts();
    }, [currentPage, status]);

    useEffect(() => {
        getAllPerformanceGoals({ page: 1, limit: 40 });
    }, []);

    useEffect(() => {
        if (!dropdownWorkspaces?.length) getWorkspacesForDropdown();
    }, []);

    useEffect(() => {
        if (!showMetaAdSettings) {
            setMetaAdSetting(INITIAL_META_AD_SETTING);
            setMetaAdSettingErrors({});
        }
    }, [showMetaAdSettings]);

    return (
        <>
            <div className={Styles.MainHeading}>Create New Campaign</div>

            <div>
                <div className="my-3">
                    <div className="d-flex align-items-center gap-3 flex-wrap mb-2">
                        <div className="graphik-reg f14">Select Platforms:</div>
                        <div className="d-flex gap-3 flex-wrap">
                            {platformIconMapping.map(({ account, Icon }) => {
                                const isConnected = isPlatformConnected(account);
                                const isSelected = CampaignPostData.platforms.includes(account);
                                const isAdCampaignOnlyMeta =
                                    CampaignPostData.option === "Ad Campaign" && !isMetaAdPlatform(account);
                                const canSelectPlatform = isConnected && !isAdCampaignOnlyMeta;

                                return (
                                    <div
                                        key={account}
                                        onClick={() => canSelectPlatform && handlePlatformChange(account)}
                                        className={`${Styles.CampaignPlatform} ${isConnected && isSelected ? Styles.Selected :
                                            !isConnected ? Styles.unSelected :
                                                Styles.Disconnected
                                            }`}
                                        style={{
                                            position: 'relative',
                                            cursor: canSelectPlatform ? 'pointer' : 'not-allowed',
                                            opacity: isAdCampaignOnlyMeta ? 0.4 : 1,
                                        }}
                                        title={
                                            isAdCampaignOnlyMeta
                                                ? "Ad campaigns can only use Facebook and Instagram"
                                                : undefined
                                        }
                                    >
                                        <Icon />
                                        {!isConnected && (
                                            <div className={Styles.LockedOverlay}>
                                                <IconButton
                                                    icon={<FiLock className={`${Styles.lockIcon} c-gray`} />}
                                                    content={`Please connect your ${account} account to continue.`}
                                                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                                    tooltipPlacement="auto"
                                                />
                                            </div>

                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    {errors.platforms.message && <div className={Styles.ErrorText}>{errors.platforms.message}</div>}
                </div>

                <div className="my-3">
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                        <div className="graphik-reg f14">Select Media Types:</div>
                        <div className="d-flex flex-wrap gap-3">
                            {fileTypeMapping.map((el, index) => {
                                const IconLeft = el.iconLeft;
                                const IconRight = el.iconRight;
                                const IconArrow = el.iconArrow;
                                const isSelected = CampaignPostData.selectedMediaOptions.includes(el.id);
                                return (
                                    <div
                                        key={index}
                                        onClick={() => handleFileTypeChange(el.id)}
                                        className={`d-flex align-items-center gap-2 ${Styles.CampaignPlatform} ${isSelected ? Styles.Selected : Styles.unSelected}`}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <span className="graphik-reg f14">{el.label}</span>
                                        <span className="d-flex align-items-center gap-2">
                                            <IconLeft size={14} />
                                            <IconArrow size={12} />
                                            <IconRight size={18} />
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    {errors.fileTypes.message && <div className={Styles.ErrorText}>{errors.fileTypes.message}</div>}
                </div>




                <Row className="my-3">
                    {CampaignPostData.selectedMediaOptions.includes(SocialStrategyMediaType.UGC) && (
                        <Col md={4}>
                            <p className="graphik-reg f14 oneline-text mb-2">Select avatar for UGC</p>
                            <SelectOne
                                value={selectedUgcAvatar || null}
                                options={UGC_AVATAR_OPTIONS}
                                variant="squared"
                                placeholder="Select avatar"
                                onChange={(e) => {
                                    setSelectedUgcAvatar(e || null);
                                    clearErrorForField("ugcAvatar");
                                }}
                                customClasses="c-black"
                                noOptionMessage="No avatars found"
                            />
                            {errors.ugcAvatar.message && <div className={Styles.ErrorText}>{errors.ugcAvatar.message}</div>}
                        </Col>
                    )}
                    <Col md={4}>
                        <p className="graphik-reg f14 oneline-text mb-2">Select Campaign Objective <span className="c-secondary">*</span></p>
                        <SelectOne
                            value={CampaignPostData.performanceGoal || null}
                            options={performanceData}
                            variant="squared"
                            placeholder="Select a goal"
                            onChange={(e) => {
                                setCampaignPostData((prev) => ({ ...prev, performanceGoal: e || null }));
                                clearErrorForField("performanceGoal");
                            }}
                            customClasses="c-black"
                            noOptionMessage="No Goals Found"
                        />
                        {errors.performanceGoal.message && <div className={Styles.ErrorText}>{errors.performanceGoal.message}</div>}
                    </Col>
                    <Col md={4}>
                        <p className="graphik-reg f14 oneline-text mb-2">Select Campaign workspace <span className="c-secondary">*</span></p>
                        <SelectOne
                            value={selectedWorkspace || null}
                            options={dropdownWorkspaces}
                            variant="squared"
                            placeholder="Select a workspace"
                            onChange={(e) => {
                                setSelectedWorkspace(e || null);
                                clearErrorForField("workspace");
                            }}
                            customClasses="c-black"
                            noOptionMessage="No workspaces found"
                        />
                        {errors.workspace.message && <div className={Styles.ErrorText}>{errors.workspace.message}</div>}
                    </Col>
                </Row>

                {CampaignPostData.selectedMediaOptions.includes(SocialStrategyMediaType.IMAGE_TO_VIDEO) && (
                    <div className="my-3">
                        <p className="graphik-reg f14 mb-2">Upload images (Image to Video)</p>
                        <FileUploader
                            getUploadedFile={handleImageToVideoFiles}
                            multiple={true}
                            acceptExtension={imageAcceptExtension}
                        />
                        {imageToVideoFiles.length > 0 && (
                            <div className="d-flex flex-wrap gap-2 mt-2">
                                {imageToVideoFiles.map(({ file, previewUrl }, index) => (
                                    <div
                                        key={`${file.name}-${file.size}-${index}`}
                                        className="d-flex align-items-center gap-2 border rounded p-2"
                                        style={{ maxWidth: 200 }}
                                    >
                                        <img src={previewUrl} alt={file.name} style={{ width: 40, height: 40, objectFit: "cover" }} />
                                        <span className="graphik-reg f12 text-truncate flex-grow-1" title={file.name}>{file.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveImageToVideoFile(index)}
                                            className="border-0 bg-transparent p-0 c-gray cursor-pointer"
                                            aria-label="Remove file"
                                        >
                                            <HiMiniXMark size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                        {errors.imageToVideoFiles.message && <div className={Styles.ErrorText}>{errors.imageToVideoFiles.message}</div>}
                    </div>
                )}
            </div>

            <div className={`${Styles.PostHeader} mb-3`}>
                <div>
                    <RobiDataAnalyze
                        placeholder="What kind of campaign would you like to create?"
                        buttonLabel={"Create"}
                        onClick={HandleCreateCampaignPost}
                        value={CampaignPostData.prompt}
                        onChange={handlePromptChange}
                        loadingStates={Loading}
                    />
                    {errors.prompt.message && <div className={Styles.ErrorText}>{errors.prompt.message}</div>}
                </div>
                <div>
                    <div className="mb-2 d-flex justify-content-between flex-wrap">
                        {campaignOptions.map((label) => (
                            <div key={label}>
                                <Button
                                    label={label}
                                    variant={CampaignPostData.option === label ? "contained" : "outlined"}
                                    color="primary"
                                    size="medium"
                                    customClasses={Styles.executionUnderRobiBtn}
                                    onClick={() => handleCampaignBtnClick(label)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showMetaAdSettings && (
                <div
                    ref={metaAdSettingsSectionRef}
                    id="meta-ad-campaign-settings"
                    className={Styles.MetaAdSettingsAnchor}
                >
                    <MetaAdCampaignSettings
                        value={metaAdSetting}
                        onChange={(next) => {
                            setMetaAdSetting(next);
                            setMetaAdSettingErrors({});
                        }}
                        errors={metaAdSettingErrors}
                    />
                </div>
            )}

            <div className="d-flex align-items-center justify-content-between mb-2">
                <Heading label="Social Media Campaign" variant="heading3" />
                <div className="p-4">
                    <IconButton
                        icon={<FiRefreshCw size={16} />}
                        content="Refresh campaign list"
                        onClick={async () => {
                            await fetchCampaigns();
                            toast.success("Campaign list refreshed");
                        }}
                        variant="plain"
                    />
                </div>
            </div>

            <Tabs
                id="dummy-tabs"
                activeKey={status}
                onSelect={(k) => setStatus(k || 'ALL')}
                className="social-strategy-Tab"
            >
                <Tab eventKey="ALL" title="All Campaigns"><SocialMediaCampaignList setShowDeleteModal={setShowDeleteModal} setSelectedSocialCampaign={setSelectedSocialCampaign} /></Tab>
                <Tab eventKey="ACTIVE" title="Active"><SocialMediaCampaignList setShowDeleteModal={setShowDeleteModal} setSelectedSocialCampaign={setSelectedSocialCampaign} /></Tab>
                <Tab eventKey="UPCOMING" title="Upcoming"><SocialMediaCampaignList setShowDeleteModal={setShowDeleteModal} setSelectedSocialCampaign={setSelectedSocialCampaign} /></Tab>
                <Tab eventKey="DRAFT" title="Draft"><SocialMediaCampaignList setShowDeleteModal={setShowDeleteModal} setSelectedSocialCampaign={setSelectedSocialCampaign} /></Tab>
                <Tab eventKey="ARCHIVE" title="Archive"><SocialMediaCampaignList setShowDeleteModal={setShowDeleteModal} setSelectedSocialCampaign={setSelectedSocialCampaign} /></Tab>

            </Tabs>
            <div className="d-flex justify-content-end">
                <PaginationComponent
                    currentPage={currentPage}
                    limit={limit}
                    setCurrentPage={setCurrentPage}
                    total={total}
                />
            </div>
            <DeleteSocialStrategyModal show={showDeleteModal} onHide={setShowDeleteModal} SelectedSocialCampaign={SelectedSocialCampaign} setSelectedSocialCampaign={setSelectedSocialCampaign} refetch={() => { fetchCampaigns() }} />
        </>
    );
};

export default SocialStrategyExecution;
