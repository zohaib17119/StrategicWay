import Heading from "src/components/common/Heading"
import Styles from "./style.module.scss"
import { FaInstagramSquare, FaSyncAlt } from "react-icons/fa"
import { RxCross2 } from "react-icons/rx"
import { GoPlus } from "react-icons/go"
import AuthorizationModal from "src/components/Modals/AuthorizationModal"
import { useEffect, useState } from "react"
import { BsFire } from "react-icons/bs"
import { useGoogleLogin } from '@react-oauth/google';
import { useCrm } from "src/hooks/form/useCrm"
import CommonModal from "src/components/Modals/CommonModal"
import { MdOutlineMailOutline } from "react-icons/md"
import { FaGoogle, FaLinkedin, FaSquareFacebook, FaSquareInstagram, FaSquarePhone, FaSquarePinterest, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"
import { PiMicrosoftOutlookLogoFill } from "react-icons/pi"
import NumberAuthorizationModal from "src/components/Modals/NumberAuthorizationModal"
import FhirAuthButton from "src/components/FhirAuthButton"
import { useNavigate, useSearchParams } from "react-router-dom"
import TooltipCustom from "src/components/common/TooltipCustom"
import { toast } from "react-toastify"
import { TikTokConnect } from "src/components/TitkokLogin"
import { PinterestConnect } from "src/components/PinterestLogin"
import { LinkedInLoginButton } from "src/components/LinkedInLogin"
import { FBLoginButton } from "src/components/FBLogin";
import { IoLogoTiktok } from "react-icons/io5";
import { InstagramLoginButton } from "src/components/InstaLogin"
import { TwitterLoginButton } from "src/components/TwitterLogin"
import Button from "src/components/common/Button"
import { getUserPages, getInstaAccounts } from "src/utils/SocialMediaFunc"
import SelectOne from "src/components/common/Form/SelectOne"
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy"
import DisconnectModalComponent from "src/components/DisconnectModalComponent"
import SkeletonLoading from "src/components/SkeletonLoading"
import SocialAccountSyncSkeletonLoader from "src/components/SkeltonLoaders/SocialAccountSyncSkeletonLoader"
import { SocialStrategyAccountsType } from '../../../../src/enums/socialStrategyEnum'
import { IpostFacebookAccountData, IpostInstagramAccountData } from "src/types/socialStrategy"
import GmbSelectBusinessModal from "./GmbSelectBusinessModal"
import { useAuth } from "src/hooks/useAuth"
import { SiHubspot, SiQuickbooks } from "react-icons/si"
import QuickbooksService from "src/Services/quickbooks.service"
import { useAccountSyncPresence } from "src/hooks/useAccountSyncPresence"
import axios from "axios"
import InstagramTestPostModal from "./InstagramTestPostModal";
import FacebookPostModal from "./FacebookPostModal";
import InstagramInsightsPermissionPanel from "src/components/InstagramInsightsPermissionPanel"



const TickIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/tick-Icon.png";

const AccountSync = () => {
    const { VerifyToken, user: currentUser } = useAuth()
    // Remove once tested in dev
    useAccountSyncPresence({
        userId: currentUser?._id,
        businessId: currentUser?.businessId,
    });
    const [params, setParams] = useSearchParams();
    const redirectUrl = params.get("redirectUrl") || null;
    const navigate = useNavigate();
    const accountConnacted = params.get("accountConnacted");

    const {
        connectGoogleAccount,
        connectOutlookAccount,
        disconnectUserEmail,
        connectYouTubeAccount,
        connectGmbAccount,
    } = useCrm(null);
    const { user } = useAuth()

    const { fetchConnectedSocialAccounts, disconnectSocialAccount, postFacebookAccountDetails, postInstagramAccountDetails, store: { socialAccountConnections, status } } = useSocialStrategy(null);

    const [ModalShow, setModalShow] = useState(false);
    const [numberAuthModalShow, setNumberAuthModalShow] = useState(false);
    const [ShowConnectEmailModal, setShowConnectEmailModal] = useState(false);
    const [showSocialConnectModal, setShowSocialConnectModal] = useState<string | null>(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [allowAccountDisconnect, setAllowAccountDisconnect] = useState('');
    const [disconnectLoading, setDisconnectLoading] = useState(false);
    const [ShowGmbModal, setShowGmbModal] = useState(false);
    const [quickbooksStatus, setQuickbooksStatus] = useState<{ isConnected?: boolean; lastSyncedAt?: string }>({});
    const [quickbooksLoading, setQuickbooksLoading] = useState(false);
    const [quickbooksSyncing, setQuickbooksSyncing] = useState(false);
    
    // Test Post Modal State
    const [showInstaTestModal, setShowInstaTestModal] = useState(false);
    const [showFBPostModal, setShowFBPostModal] = useState(false);


    //Facebook States
    const [facebookPages, setFacebookPages] = useState([]);
    const [selectedFacebookPage, setSelectedFacebookPage] = useState(null);
    const [loadingPages, setLoadingPages] = useState(false);
    // Instagram states
    const [instagramAccounts, setInstagramAccounts] = useState([]);
    const [selectedInstagramAccount, setSelectedInstagramAccount] = useState(null);
    const [loadingInstagramAccounts, setLoadingInstagramAccounts] = useState(false);

    // Social Media Connection States
    const [socialConnections, setSocialConnections] = useState({
        facebook: false,
        tiktok: false,
        pinterest: false,
        linkedin: false,
        instagram: false,
        xtwitter: false
    });

    // Check social media connection status on component mount
    useEffect(() => {
        setSocialConnections({
            facebook: !!localStorage.getItem("facebook_token"),
            tiktok: !!localStorage.getItem("tiktok_token"),
            pinterest: !!localStorage.getItem("pinterest_token"),
            linkedin: !!localStorage.getItem("linkedIn_token"),
            xtwitter: !!localStorage.getItem("twitter_token"),
            instagram: !!localStorage.getItem("instagram_token"),
        });
    }, []);


    const HandleNumberAuthModal = () => {
        setNumberAuthModalShow(true);
    };

    // Social Media Connection Handlers
    const handleSocialConnect = (platform: string) => {
        setShowSocialConnectModal(platform);
    };

    // Social Media Success Handlers
    const onFacebookSuccess = async (token: string) => {
        try {
            setLoadingPages(true);

            if (!token || typeof token !== 'string') throw new Error('Invalid token provided');

            const fbPagesRaw = await getUserPages(token);
            if (!Array.isArray(fbPagesRaw)) throw new Error('Invalid response from Facebook API');

            if (fbPagesRaw.length === 0) {
            toast.error("No Facebook pages found. You may need to create a Facebook page first.");
            // close the modal since there is nothing to pick
            setShowSocialConnectModal(null);
            return;
            }

            const pageOptions: IpostFacebookAccountData[] = fbPagesRaw
            .map(page => {
                if (!page?.id || !page?.access_token) return null;
                return {
                value: page.id,
                label: page.name || 'Unnamed Page',
                accessToken: page.access_token,
                logo: ""
                } as IpostFacebookAccountData;
            })
            .filter((p): p is IpostFacebookAccountData => p !== null);

            if (pageOptions.length === 0) {
                toast.error("No valid Facebook pages found. Please ensure your pages have proper permissions.");
                setShowSocialConnectModal(null);
                return;
            }
            setFacebookPages(pageOptions);
            toast.info(`${pageOptions.length} Facebook page(s) found. Please select one and click Save.`);
        } catch (error) {
            console.error("Error in Facebook connection:", error);
            setShowSocialConnectModal(null);
        } finally {
            setLoadingPages(false);
        }
    };


    const handlePageSelection = async () => {
        if (!selectedFacebookPage) {
            toast.error("Please select a Facebook page");
            return;
        }
        try {
            setDisconnectLoading(true);

            const resp = await postFacebookAccountDetails(selectedFacebookPage);
            if (resp?.payload?.statusCode === '10000' || resp?.payload?.status == 200) {
                toast.success(`Connected page: ${selectedFacebookPage.label}`);

                setSocialConnections(prev => ({ ...prev, facebook: true }));
                setShowSocialConnectModal(null);
                setSelectedFacebookPage(null);
                setFacebookPages([]);

                // refresh server-side connection state
                fetchConnectedSocialAccounts();
            } else {
                toast.error("Failed to connect the selected Facebook page.");
            }
        } catch (e) {
            console.error(e);
            toast.error("Something went wrong connecting that page.");
        } finally {
            setDisconnectLoading(false);
        }
    };


    // Updated onInstaSuccess function
    const onInstaSuccess = async (token: string) => {
        try {
            setLoadingInstagramAccounts(true);

            // Validate token
            if (!token || typeof token !== 'string') {
                throw new Error('Invalid token provided');
            }

            const userInfo = await axios.get(
                `https://graph.instagram.com/me?fields=id,username&access_token=${token}`
            );
            console.log("userInfo", userInfo)
            const accountOptions: IpostInstagramAccountData[] = [{
                value: userInfo.data.id,
                label: userInfo.data.username,
                accessToken: token,
                pageId: userInfo.data.id,
            }]
            console.log("accountOptions", accountOptions)
            // if (!instaAccounts || !Array.isArray(instaAccounts)) {
            //     throw new Error('Invalid response from Instagram API');
            // }

            // if (instaAccounts.length === 0) {
            //     toast.error("No Instagram business accounts found");
            //     setShowSocialConnectModal(null);
            //     return;
            // }

            // Transform and validate the data
            // const accountOptions: IpostInstagramAccountData[] = instaAccounts
            //     .map(account => {
            //         // Validate required fields
            //         if (!account.instagram_business_account?.id) {
            //             console.error('Account missing business account ID:', account);
            //             return null;
            //         }

            //         if (!account.access_token) {
            //             console.error('Account missing access token:', account);
            //             return null;
            //         }

            //         if (!account.id) {
            //             console.error('Account missing page ID:', account);
            //             return null;
            //         }

            //         return {
            //             value: account.instagram_business_account.id,
            //             label: account.igUserName || account.global_brand_page_name || 'Unknown Account',
            //             accessToken: account.access_token,
            //             pageId: account.id
            //         };
            //     })
            //     .filter((account): account is IpostInstagramAccountData => account !== null);

            if (accountOptions.length === 0) {
                toast.error("No valid Instagram business accounts found");
                setShowSocialConnectModal(null);
                return;
            }

            localStorage.setItem("instagram_token", token);

            setInstagramAccounts(accountOptions);

            const message = accountOptions.length === 1
                ? "Instagram account found. Please click Save to connect."
                : `${accountOptions.length} Instagram accounts found. Please select an account and click Save.`;

            toast.info(message);

            if (accountOptions.length === 1) {
                setSelectedInstagramAccount(accountOptions[0]);
            }

        } catch (error) {
            console.error("Error in Instagram connection:", error);
            toast.error("Failed to fetch Instagram accounts");
            setShowSocialConnectModal(null);
        } finally {
            setLoadingInstagramAccounts(false);
        }
    };

    // New function for Instagram account selection
    const handleInstagramAccountSelection = async () => {
        if (!selectedInstagramAccount) {
            toast.error("Please select an Instagram account");
            return;
        }
        try {
            setDisconnectLoading(true);

            const resp = await postInstagramAccountDetails(selectedInstagramAccount);
            console.log("Instagram connection response:", resp);
            if (resp?.payload?.statusCode === '10000' || resp?.payload?.status == 200) {
                toast.success(`Connected account: ${selectedInstagramAccount.label}`);
                
                setSocialConnections(prev => ({ ...prev, instagram: true }));
                
                setShowSocialConnectModal(null);
                
                setSelectedInstagramAccount(null);
                setInstagramAccounts([]);
                
                fetchConnectedSocialAccounts();
            } else {
                toast.error("Failed to connect the selected Instagram account.");
            }
        } catch (error) {
            console.error("Error connecting Instagram account:", error);
            toast.error("Something went wrong connecting that account.");
        } finally {
            setDisconnectLoading(false);
        }
    };


    const onTikTokSuccess = (token: string) => {
        localStorage.setItem("tiktok_token", token);
        setSocialConnections((prev) => ({ ...prev, tiktok: true }));
        toast.success("TikTok account connected successfully");
        setShowSocialConnectModal(null);
    };

    const onPinterestSuccess = (token: string) => {
        localStorage.setItem("pinterest_token", token);
        setSocialConnections((prev) => ({ ...prev, pinterest: true }));
        toast.success("Pinterest account connected successfully");
        setShowSocialConnectModal(null);
    };

    const onLinkedInSuccess = (token: string) => {
        localStorage.setItem("linkedIn_token", token);
        setSocialConnections((prev) => ({ ...prev, linkedin: true }));
        toast.success("LinkedIn account connected successfully");
        setShowSocialConnectModal(null);
        fetchConnectedSocialAccounts();
    };

    // Social Media Error Handlers
    const onSocialError = (platform: string, err: any) => {
        toast.error(`${platform} connection failed`);
        setShowSocialConnectModal(null);
    };

    // Update the disconnectSocialMedia function to handle different platforms properly
    const disconnectSocialMedia = async (platform: string) => {
        setDisconnectLoading(true);

        try {
            const platformUpper = platform.toUpperCase();

            // Check if platform is valid
            const validPlatforms = Object.values(SocialStrategyAccountsType);
            if (!validPlatforms.includes(platformUpper as SocialStrategyAccountsType)) {
                toast.error('Selected platform is not supported.');
                return;
            }

            // Proceed only if valid
            const response = await disconnectSocialAccount(platformUpper);

            if (response?.payload?.statusCode === '10000' || response.payload?.status == 200) {
                localStorage.removeItem(`${platform}_token`);
                if (platform === 'facebook') {
                    localStorage.removeItem('facebook_selected_page');
                }
                if (platform === 'instagram') {
                    localStorage.removeItem('instagram_selected_account');
                }

                setSocialConnections(prev => ({
                    ...prev,
                    [platform]: false,
                }));

                toast.success(`${platform.charAt(0).toUpperCase() + platform.slice(1)} account disconnected successfully`);
                fetchConnectedSocialAccounts();
            } else {
                toast.error(`Failed to disconnect ${platform} account.`);
            }
        } catch (error) {
            console.error(`Error disconnecting ${platform}:`, error);
        } finally {
            setDisconnectLoading(false);
            setShowDeleteModal(false);
            setAllowAccountDisconnect('');
        }
    };

    // Add this function to handle the disconnect confirmation
    const handleDisconnectConfirm = () => {
        if (allowAccountDisconnect) {
            disconnectSocialMedia(allowAccountDisconnect);
        }
    };



    const connectGoogleAcc = useGoogleLogin({
        onSuccess: async ({ code }) => {
            await connectGoogleAccount({ code: code }).then(() => {
                if (redirectUrl) {
                    navigate(redirectUrl)
                }
            })
        },
        flow: 'auth-code',
        scope: 'https://mail.google.com/' // for full access to gmail account
    });

    const onGoogleConnect = () => {
        setShowConnectEmailModal(false)
        connectGoogleAcc()
    }


    // Disconnect Email Account 
    const disconnectEmailAccount = () => {
        disconnectUserEmail().then(({ payload }) => {
            if (payload?.status === 200) {
                VerifyToken()
            }

        })

    }


    const onConnectOutlook = async () => {
        const res = await connectOutlookAccount()
        if (res?.payload?.data?.redirectUrl) {
            window.location.href = res?.payload?.data?.redirectUrl
        }
    };


    const onConnectHubspot = async () => {
        window.location.href = `${import.meta.env.VITE_APP_BASE_URL}/social-auth/auth/hubspot?userId=${currentUser?._id}&businessId=${currentUser?.businessId}`;
    };


    const connectYouTubeAcc = useGoogleLogin({
        onSuccess: async ({ code }) => {
            setShowSocialConnectModal(null);
            await connectYouTubeAccount({ code }).then(() => {
                if (redirectUrl) {
                    fetchConnectedSocialAccounts();
                    navigate(redirectUrl);
                }
            });
        },
        flow: 'auth-code',
        scope: `
                https://www.googleapis.com/auth/youtube
                https://www.googleapis.com/auth/youtube.force-ssl
                https://www.googleapis.com/auth/yt-analytics.readonly
                https://www.googleapis.com/auth/youtube.upload
            `.trim().replace(/\s+/g, ' '),
    });



    const connectGmbAcc = useGoogleLogin({
        onSuccess: async ({ code }) => {
            setShowSocialConnectModal(null);
            await connectGmbAccount({ code })
                .then(() => {
                    setShowGmbModal(true)
                    fetchConnectedSocialAccounts();
                });
        },
        flow: 'auth-code',
        ux_mode: 'popup',
        scope: [
            'https://www.googleapis.com/auth/business.manage',
            'https://www.googleapis.com/auth/userinfo.email',
            'https://www.googleapis.com/auth/userinfo.profile',
            'openid',
        ].join(' '),
    });


    useEffect(() => {
        fetchConnectedSocialAccounts();
    }, [])

    const loadQuickbooksStatus = async () => {
        try {
            const response = await QuickbooksService.getStatus();
            setQuickbooksStatus(response?.data?.data ?? {});
        } catch (error) {
            setQuickbooksStatus({});
        }
    };

    useEffect(() => {
        loadQuickbooksStatus();
    }, []);

    const handleQuickbooksConnect = async () => {
        setQuickbooksLoading(true);
        try {
            const response = await QuickbooksService.getConnectUrl();
            const url = response?.data?.data?.connectUrl;
            if (url) {
                window.location.href = url;
            }
        } finally {
            setQuickbooksLoading(false);
        }
    };

    const handleQuickbooksDisconnect = async () => {
        setQuickbooksLoading(true);
        try {
            await QuickbooksService.disconnect();
            await loadQuickbooksStatus();
        } finally {
            setQuickbooksLoading(false);
        }
    };

    const handleQuickbooksSync = async () => {
        setQuickbooksSyncing(true);
        try {
            await QuickbooksService.sync();
            await loadQuickbooksStatus();
        } finally {
            setQuickbooksSyncing(false);
        }
    };

    useEffect(() => {
        if (accountConnacted === "true") {
            toast.success("Outlook account connected successfully")
            setParams('')
        }
    }, [accountConnacted])


    return (
        <div className={Styles.AccountSyncMainWrapper}>
            <Heading label="Service Account Sync" variant="heading1" customClasses="f24 graphik-semibold" />

            <div className={Styles.AccountDetailMainWrapper}>
                <div className={'dflexCenter gap-3 justify-content-between'} >
                    {
                        user?.thirdPartyAuthTokens?.access_token ?
                            <TooltipCustom
                                content={
                                    <div>
                                        <p className="capitalize-first-letter">
                                            <strong >{user?.thirdPartyAuthTokens?.accountType}</strong> account is connected
                                        </p>
                                        <p>
                                            <strong>Email:</strong> <span className="c-primary">{(user?.thirdPartyAuthTokens as any)?.email ?? "N/A"}</span>
                                        </p>
                                    </div>
                                }
                                icon={
                                    <div className={'dflexCenter gap-3 justify-content-between'} >
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary "><MdOutlineMailOutline /></span>
                                            <div className={`${Styles.AccountName} ${user?.thirdPartyAuthTokens?.access_token ? Styles.Active : ''}`}>
                                                Email
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${user?.thirdPartyAuthTokens?.access_token || Math.random()}`}

                            />
                            :
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary "><MdOutlineMailOutline /></span>
                                <div className={`${Styles.AccountName} ${user?.thirdPartyAuthTokens?.access_token ? Styles.Active : ''}`}>
                                    Email
                                </div>
                            </div>
                    }
                </div>
                {
                    user?.thirdPartyAuthTokens?.access_token ?
                        <div className={Styles.AccountStatusMainWrapper} >
                            <div className={`${Styles.AccountStatus} ${Styles.Active}`}>Connected</div>
                            <div className={Styles.SyncButton}><FaSyncAlt /></div>
                            <span className={Styles.CancelButton} onClick={() => disconnectEmailAccount()}><RxCross2 /></span>
                        </div>
                        :
                        <div className={Styles.AccountStatusMainWrapper} >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <span className={Styles.AddButton} onClick={() => setShowConnectEmailModal(true)}><GoPlus /></span>
                        </div>
                }
            </div>


            <div className={`${Styles.AccountDetailMainWrapper}`}>
                {
                    user?.business?.phone ?
                        <TooltipCustom
                            content={
                                <div>
                                    {user?.business?.phone?.number}
                                </div>
                            }
                            icon={
                                <div className={'dflexCenter gap-3 justify-content-between'} >
                                    <div className="dflexCenter gap-3">
                                        <span className="f40 d-flex c-primary "><FaSquarePhone /></span>
                                        <div className={`${Styles.AccountName} ${user?.thirdPartyAuthTokens?.access_token ? Styles.Active : ''}`}>
                                            Phone Number
                                        </div>
                                    </div>
                                    <div className={Styles.TickLogoMain}>
                                        <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                    </div>
                                </div>
                            }
                            key={`${user?.thirdPartyAuthTokens?.access_token || Math.random()}`}

                        />
                        :
                        <div className={'dflexCenter gap-3 justify-content-between'} >
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary"><FaSquarePhone /></span>
                                <div className={Styles.AccountName}>Phone Number</div>
                            </div>
                        </div>
                }
                {!user?.business?.phone ?
                    <div className={Styles.AccountStatusMainWrapper} onClick={() => HandleNumberAuthModal()}>
                        <div className={Styles.AccountStatus}>Not Connected</div>
                        <div className={Styles.AddButton}><GoPlus /></div>
                    </div>
                    :
                    <div className={Styles.AccountStatusMainWrapper} >
                        <div className={`c-primary f16`}>Connected</div>
                    </div>
                }
            </div>

            <div className={`${Styles.AccountDetailMainWrapper}`}>
                <div className={'dflexCenter gap-3 justify-content-between'} >
                    <div className="dflexCenter gap-3">
                        <span className="f40 d-flex c-primary"><SiQuickbooks /></span>
                        <div>
                            <div className={Styles.AccountName}>QuickBooks</div>
                            {quickbooksStatus?.isConnected && (
                                <div className={Styles.AccountSubtext}>
                                    QuickBooks connected - Last synced: {quickbooksStatus?.lastSyncedAt
                                        ? new Date(quickbooksStatus.lastSyncedAt).toLocaleString()
                                        : "Not synced yet"}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {quickbooksStatus?.isConnected ? (
                    <div className={Styles.AccountStatusMainWrapper}>
                        <div className={`${Styles.AccountStatus} ${Styles.Active}`}>Connected</div>
                        <div
                            className={Styles.SyncButton}
                            onClick={quickbooksSyncing ? undefined : handleQuickbooksSync}
                            style={quickbooksSyncing ? { opacity: 0.6 } : undefined}
                        >
                            <FaSyncAlt />
                        </div>
                        <span
                            className={Styles.CancelButton}
                            onClick={quickbooksLoading ? undefined : handleQuickbooksDisconnect}
                            style={quickbooksLoading ? { opacity: 0.6 } : undefined}
                        >
                            <RxCross2 />
                        </span>
                    </div>
                ) : (
                    <div className={Styles.AccountStatusMainWrapper} onClick={quickbooksLoading ? undefined : handleQuickbooksConnect}>
                        <div className={Styles.AccountStatus}>Not Connected</div>
                        <span className={Styles.AddButton} style={quickbooksLoading ? { opacity: 0.6 } : undefined}><GoPlus /></span>
                    </div>
                )}
            </div>


            <div className={`${Styles.AccountDetailMainWrapper}`}>
                <div className={'dflexCenter gap-3 justify-content-between'} >
                    <div className="dflexCenter gap-3">
                        <span className="f40 d-flex c-primary"><BsFire /></span>
                        <div className={Styles.AccountName}>FHIR Epic</div>
                    </div>
                </div>
                <div className={`${Styles.AccountStatusMainWrapper} d-block text-right`} >
                    <div>
                        <FhirAuthButton />
                    </div>
                </div>
            </div>
            <Heading label="Social Account Sync" variant="heading1" customClasses="f24 graphik-semibold mt-4" />
            <SkeletonLoading loaded={status === "pending" ? false : true} loader={<SocialAccountSyncSkeletonLoader />}>
                {/* LinkedIn Section */}

                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={"dflexCenter gap-3 justify-content-between"}>
                        {socialAccountConnections?.linkedin?.access_token ? (
                            <TooltipCustom
                                content={<div><p><strong>LinkedIn</strong> account is connected</p></div>}
                                icon={
                                    <div className={"dflexCenter gap-3 justify-content-between"}>
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary">
                                                <FaLinkedin />
                                            </span>
                                            <div
                                                className={`${Styles.AccountName} ${socialAccountConnections?.linkedin?.access_token ? Styles.Active : ""
                                                    }`}
                                            >
                                                LinkedIn
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.linkedin?.access_token || Math.random()}`}
                            />
                        ) : (
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary">
                                    <FaLinkedin />
                                </span>
                                <div className={Styles.AccountName}>LinkedIn</div>
                            </div>
                        )}
                    </div>
                    {!socialAccountConnections?.linkedin?.access_token ? (
                        <div
                            className={Styles.AccountStatusMainWrapper}
                            onClick={() => handleSocialConnect("linkedin")}
                        >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <div className={Styles.AddButton}>
                                <GoPlus />
                            </div>
                        </div>
                    ) : (
                        <div className={Styles.AccountStatusMainWrapper}>
                            <div className={`c-primary f16`}>Connected</div>
                            <span
                                className={Styles.CancelButton}
                                onClick={() => {
                                    setAllowAccountDisconnect("linkedin")
                                    setShowDeleteModal(true)
                                }}
                            >
                                <RxCross2 />
                            </span>
                        </div>
                    )}
                </div>


                {/* Connect Hubspot Account */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={'dflexCenter gap-3 justify-content-between'} >
                        <div className="dflexCenter gap-3">
                            <span className="f40 d-flex c-primary"><SiHubspot /></span>
                            <div className={Styles.AccountName}>Hubspot</div>
                        </div>
                    </div>
                    {
                        socialAccountConnections?.hubspot?.access_token ?
                            <div className={Styles.AccountStatusMainWrapper} >
                                <div className={`${Styles.AccountStatus} ${Styles.Active}`}>Connected</div>
                                <span
                                    className={Styles.CancelButton}
                                    onClick={() => {
                                        setAllowAccountDisconnect("hubspot")
                                        setShowDeleteModal(true)
                                    }}
                                >
                                    <RxCross2 />
                                </span> 
                            </div>
                            :
                            <div className={Styles.AccountStatusMainWrapper} >
                                <div className={Styles.AccountStatus}>Not Connected</div>
                                <span className={Styles.AddButton} onClick={onConnectHubspot}><GoPlus /></span>
                            </div>
                    }
                </div>


                {/* Youtube Section  */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    {
                        user?.youtubeAuthTokens?.access_token && socialAccountConnections?.youtube?.access_token ?
                            <TooltipCustom
                                content={
                                    <div>
                                        {user?.youtubeAuthTokens?.email}
                                    </div>
                                }
                                icon={
                                    <div className={'dflexCenter gap-3 justify-content-between'} >
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary "><FaYoutube /></span>
                                            <div className={`${Styles.AccountName} ${socialAccountConnections?.youtube?.access_token ? Styles.Active : ''}`}>
                                                Youtube
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${user?.youtubeAuthTokens?.access_token && socialAccountConnections?.youtube?.access_token || Math.random()}`}

                            />
                            :
                            <div className={'dflexCenter gap-3 justify-content-between'} >
                                <div className="dflexCenter gap-3">
                                    <span className="f40 d-flex c-primary"><FaYoutube /></span>
                                    <div className={Styles.AccountName}>Youtube</div>
                                </div>
                            </div>
                    }
                    {
                        socialAccountConnections?.youtube?.access_token ?
                            <div className={Styles.AccountStatusMainWrapper} >
                                <div className={`${Styles.AccountStatus} ${Styles.Active}`}>Connected</div>
                                <span
                                    className={Styles.CancelButton}
                                    onClick={() => {
                                        setAllowAccountDisconnect("youtube")
                                        setShowDeleteModal(true)
                                    }}
                                >
                                    <RxCross2 />
                                </span>
                                {/* <span className={Styles.CancelButton} onClick={() => disconnectEmailAccount()}><RxCross2 /></span> */}
                            </div>
                            :
                            <div className={Styles.AccountStatusMainWrapper} >
                                <div className={Styles.AccountStatus}>Not Connected</div>
                                {/* <span className={Styles.AddButton} onClick={connectYouTubeAcc}><GoPlus /></span> */}
                                <span className={Styles.AddButton} onClick={() => handleSocialConnect("youtube")}><GoPlus /></span>
                            </div>
                    }
                </div>

                {/* Google My business Section  */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    {
                        socialAccountConnections?.gmb?.access_token ?
                            <TooltipCustom
                                content={
                                    <div>
                                        {socialAccountConnections?.gmb?.email}
                                    </div>
                                }
                                icon={
                                    <div className={'dflexCenter gap-3 justify-content-between'} >
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary "><FaGoogle /></span>
                                            <div className={`${Styles.AccountName} ${socialAccountConnections?.gmb?.access_token ? Styles.Active : ''}`}>
                                                Google My Business
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.gmb?.access_token || Math.random()}`}

                            />
                            :
                            <div className={'dflexCenter gap-3 justify-content-between'} >
                                <div className="dflexCenter gap-3">
                                    <span className="f40 d-flex c-primary"><FaGoogle /></span>
                                    <div className={Styles.AccountName}>Google My Business</div>
                                </div>
                            </div>
                    }
                    {
                        socialAccountConnections?.gmb?.access_token ?
                            <div className={Styles.AccountStatusMainWrapper} >
                                <div className={`${Styles.AccountStatus} ${Styles.Active}`}>Connected</div>
                                <span
                                    className={Styles.CancelButton}
                                    onClick={() => {
                                        setAllowAccountDisconnect("gmb")
                                        setShowDeleteModal(true)
                                    }}
                                >
                                    <RxCross2 />
                                </span>
                            </div>
                            :
                            <div className={Styles.AccountStatusMainWrapper} >
                                <div className={Styles.AccountStatus}>Not Connected</div>
                                <span className={Styles.AddButton} onClick={connectGmbAcc}><GoPlus /></span>
                            </div>
                    }
                </div>


                {/* Facebook Section */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={"dflexCenter gap-3 justify-content-between"}>
                        {socialAccountConnections?.facebook?.access_token ? (
                            <TooltipCustom
                                content={
                                    <div>
                                        <p><strong>Facebook</strong> account is connected</p>
                                        <p>
                                            <strong>Email:</strong> <span className="c-primary">{socialAccountConnections?.facebook?.email ?? "N/A"}</span>
                                        </p>
                                    </div>
                                }
                                icon={
                                    <div className={"dflexCenter gap-3 justify-content-between"}>
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary">
                                                <FaSquareFacebook />
                                            </span>
                                            <div
                                                className={`${Styles.AccountName} ${socialAccountConnections?.facebook?.access_token ? Styles.Active : ""
                                                    }`}
                                            >
                                                Facebook
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.facebook?.access_token || Math.random()}`}
                            />
                        ) : (
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary">
                                    <FaSquareFacebook />
                                </span>
                                <div className={Styles.AccountName}>Facebook</div>
                            </div>
                        )}
                    </div>
                    {!socialAccountConnections?.facebook?.access_token && !selectedFacebookPage ? (
                        <div
                            className={Styles.AccountStatusMainWrapper}
                            onClick={() => handleSocialConnect("facebook")}
                        >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <div className={Styles.AddButton}>
                                <GoPlus />
                            </div>
                        </div>
                    ) : (
                        <div className={Styles.AccountStatusMainWrapper}>
                            <div className={`c-primary f16`}>Connected</div>
                            <span 
                                className="mr-2 cursor-pointer text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded" 
                                onClick={() => navigate('/facebook-ads')}
                                style={{ fontSize: '12px', marginRight: '8px' }}
                            >
                                Ads Manager
                            </span>
                            <span 
                                className="mr-2 cursor-pointer text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded" 
                                onClick={() => setShowFBPostModal(true)}
                                style={{ fontSize: '12px', marginRight: '8px' }}
                            >
                                Create Post
                            </span>
                            <span
                                className={Styles.CancelButton}
                                onClick={() => {
                                    setAllowAccountDisconnect("facebook")
                                    setShowDeleteModal(true)
                                }}
                            >
                                <RxCross2 />
                            </span>
                        </div>
                    )}
                </div>

                {/* Instagram Section */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={"dflexCenter gap-3 justify-content-between"}>
                        {socialAccountConnections?.instagram?.access_token ? (
                            <TooltipCustom
                                content={
                                    <div>
                                        <p><strong>Instagram</strong> account is connected</p>
                                        <p>
                                            <strong>Email:</strong> <span className="c-primary">{socialAccountConnections?.instagram?.email ?? "N/A"}</span>
                                        </p>
                                    </div>
                                }
                                icon={
                                    <div className={"dflexCenter gap-3 justify-content-between"}>
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary">
                                                <FaSquareInstagram />
                                            </span>
                                            <div
                                                className={`${Styles.AccountName} ${socialAccountConnections?.instagram?.access_token ? Styles.Active : ""
                                                    }`}
                                            >
                                                Instagram
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.instagram?.access_token || Math.random()}`}
                            />
                        ) : (
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary">
                                    <FaSquareInstagram />
                                </span>
                                <div className={Styles.AccountName}>Instagram</div>
                            </div>
                        )}
                    </div>
                    {!socialAccountConnections?.instagram?.access_token ? (
                        <div
                            className={Styles.AccountStatusMainWrapper}
                            onClick={() => handleSocialConnect("instagram")}
                        >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <div className={Styles.AddButton}>
                                <GoPlus />
                            </div>
                        </div>
                    ) : (
                        <div className={Styles.AccountStatusMainWrapper}>
                            <div className={`c-primary f16`}>Connected</div>
                            <span 
                                className="mr-2 cursor-pointer text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded" 
                                onClick={() => setShowInstaTestModal(true)}
                                style={{ fontSize: '12px', marginRight: '8px' }}
                            >
                                Create Post
                            </span>
                            <span
                                className={Styles.CancelButton}
                                onClick={() => {
                                    setAllowAccountDisconnect("instagram")
                                    setShowDeleteModal(true)
                                }}
                            >
                                <RxCross2 />
                            </span>
                        </div>
                    )}
                </div>

                {/* TikTok Section */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={"dflexCenter gap-3 justify-content-between"}>
                        {socialAccountConnections?.tiktok?.access_token ? (
                            <TooltipCustom
                                content={<div><p><strong>TikTok</strong> account is connected</p></div>}
                                icon={
                                    <div className={"dflexCenter gap-3 justify-content-between"}>
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary">
                                                <IoLogoTiktok />
                                            </span>
                                            <div
                                                className={`${Styles.AccountName} ${socialAccountConnections?.tiktok?.access_token ? Styles.Active : ""
                                                    }`}
                                            >
                                                TikTok
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.tiktok?.access_token || Math.random()}`}
                            />
                        ) : (
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary">
                                    <IoLogoTiktok />
                                </span>
                                <div className={Styles.AccountName}>TikTok</div>
                            </div>
                        )}
                    </div>
                    {!socialAccountConnections?.tiktok?.access_token ? (
                        <div
                            className={Styles.AccountStatusMainWrapper}
                            onClick={() => handleSocialConnect("tiktok")}
                        >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <div className={Styles.AddButton}>
                                <GoPlus />
                            </div>
                        </div>
                    ) : (
                        <div className={Styles.AccountStatusMainWrapper}>
                            <div className={`c-primary f16`}>Connected</div>
                            <span
                                className={Styles.CancelButton}
                                onClick={() => {
                                    setAllowAccountDisconnect("tiktok")
                                    setShowDeleteModal(true)
                                }}
                            >
                                <RxCross2 />
                            </span>
                        </div>
                    )}
                </div>

                {/* Pinterest Section */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={"dflexCenter gap-3 justify-content-between"}>
                        {socialAccountConnections?.pinterest?.access_token ? (
                            <TooltipCustom
                                content={<div><p><strong>Pinterest</strong> account is connected</p></div>}
                                icon={
                                    <div className={"dflexCenter gap-3 justify-content-between"}>
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary">
                                                <FaSquarePinterest />
                                            </span>
                                            <div
                                                className={`${Styles.AccountName} ${socialAccountConnections?.pinterest?.access_token ? Styles.Active : ""
                                                    }`}
                                            >
                                                Pinterest
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.pinterest?.access_token || Math.random()}`}
                            />
                        ) : (
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary">
                                    <FaSquarePinterest />
                                </span>
                                <div className={Styles.AccountName}>Pinterest</div>
                            </div>
                        )}
                    </div>
                    {!socialAccountConnections?.pinterest?.access_token ? (
                        <div
                            className={Styles.AccountStatusMainWrapper}
                            onClick={() => handleSocialConnect("pinterest")}
                        >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <div className={Styles.AddButton}>
                                <GoPlus />
                            </div>
                        </div>
                    ) : (
                        <div className={Styles.AccountStatusMainWrapper}>
                            <div className={`c-primary f16`}>Connected</div>
                            <span
                                className={Styles.CancelButton}
                                onClick={() => {
                                    setAllowAccountDisconnect("pinterest")
                                    setShowDeleteModal(true)
                                }}
                            >
                                <RxCross2 />
                            </span>
                        </div>
                    )}
                </div>

                {/* X (Twitter) Section */}
                <div className={`${Styles.AccountDetailMainWrapper}`}>
                    <div className={"dflexCenter gap-3 justify-content-between"}>
                        {socialAccountConnections?.twitter?.access_token ? (
                            <TooltipCustom
                                content={<div><p><strong>Xtwitter</strong> account is connected</p></div>}
                                icon={
                                    <div className={"dflexCenter gap-3 justify-content-between"}>
                                        <div className="dflexCenter gap-3">
                                            <span className="f40 d-flex c-primary">
                                                <FaXTwitter />
                                            </span>
                                            <div
                                                className={`${Styles.AccountName} ${socialAccountConnections?.twitter?.access_token ? Styles.Active : ""
                                                    }`}
                                            >
                                                xtwitter
                                            </div>
                                        </div>
                                        <div className={Styles.TickLogoMain}>
                                            <img fetchPriority="high" decoding="async"src={TickIcon} alt="Tick" />
                                        </div>
                                    </div>
                                }
                                key={`${socialAccountConnections?.twitter?.access_token || Math.random()}`}
                            />
                        ) : (
                            <div className="dflexCenter gap-3">
                                <span className="f40 d-flex c-primary">
                                    <FaXTwitter />
                                </span>
                                <div className={Styles.AccountName}>{`Twitter`}</div>
                            </div>
                        )}
                    </div>
                    {!socialAccountConnections?.twitter?.access_token ? (
                        <div
                            className={Styles.AccountStatusMainWrapper}
                            onClick={() => handleSocialConnect("xtwitter")}
                        >
                            <div className={Styles.AccountStatus}>Not Connected</div>
                            <div className={Styles.AddButton}>
                                <GoPlus />
                            </div>
                        </div>
                    ) : (
                        <div className={Styles.AccountStatusMainWrapper}>
                            <div className={`c-primary f16`}>Connected</div>
                            <span
                                className={Styles.CancelButton}
                                onClick={() => {
                                    setAllowAccountDisconnect("twitter")
                                    setShowDeleteModal(true)
                                }}
                            >
                                <RxCross2 />
                            </span>
                        </div>
                    )}
                </div>
            </SkeletonLoading>

            <AuthorizationModal show={ModalShow} onHide={() => setModalShow(false)} />
            <NumberAuthorizationModal show={numberAuthModalShow} onHide={() => setNumberAuthModalShow(false)} />

            {/* Email Connect Modal - Unchanged */}
            <CommonModal
                show={ShowConnectEmailModal}
                setShow={setShowConnectEmailModal}
                Component={
                    <>
                        <p className="f26 graphik-bold">Authorize</p>
                        <p className="graphik-reg f16 my-2">Select Email Provider</p>
                        {/* Connect Google Account */}
                        <div className="dflexCenter gap-3 justify-content-between my-4">
                            <div className={`dflexCenter gap-3`}>
                                <span className="f40 d-flex"><FcGoogle /></span>
                                <span className="c-gray f20 graphik-reg">Google</span>
                            </div>
                            <div className="dflexCenter gap-3">
                                <span className="c-gray graphik-reg f14">Not Connected</span>
                                <span className="f20 c-primary cursor-pointer" onClick={onGoogleConnect}><GoPlus /></span>
                            </div>
                        </div>
                        {/* Connect Outlook Account */}
                        <div className="dflexCenter gap-3 justify-content-between my-4">
                            <div className={`dflexCenter gap-3`}>
                                <span className="f40 d-flex c-primary"><PiMicrosoftOutlookLogoFill /></span>
                                <span className="c-gray f20 graphik-reg">Outlook</span>
                            </div>
                            <div className="dflexCenter gap-3">
                                <span className="c-gray graphik-reg f14">Not Connected</span>
                                <span className="f20 c-primary cursor-pointer" onClick={onConnectOutlook}><GoPlus /></span>
                            </div>
                        </div>

                        {/* Connect Other Account */}
                        <div className="dflexCenter gap-3 justify-content-between my-4">
                            <div className={`dflexCenter gap-3`}>
                                <span className="f40 d-flex c-primary"><MdOutlineMailOutline /></span>
                                <span className="c-gray f20 graphik-reg">Other</span>
                            </div>
                            <div className="dflexCenter gap-3">
                                <span className="c-gray graphik-reg f14">Not Connected</span>
                                <span className="f20 c-primary cursor-pointer" onClick={onGoogleConnect}><GoPlus /></span>
                            </div>
                        </div>
                    </>
                }
            />

            {/* Social Media Connect Modal */}
            <CommonModal
                show={!!showSocialConnectModal}
                setShow={() => setShowSocialConnectModal(null)}
                Component={
                    <>
                        <p className="f26 graphik-bold">Authorize</p>
                        <p className="graphik-reg f16 my-2">
                            Connect your {showSocialConnectModal} account
                        </p>
                        <div className="gap-3 justify-content-between my-4">
                            <div className={`dflexCenter gap-3 justify-content-center`}>
                                {showSocialConnectModal === "facebook" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <FaSquareFacebook />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">Facebook</span>
                                    </>
                                )}
                                {showSocialConnectModal === "instagram" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <FaInstagramSquare />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">Instagram</span>
                                    </>
                                )}
                                {showSocialConnectModal === "tiktok" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <IoLogoTiktok />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">TikTok</span>
                                    </>
                                )}
                                {showSocialConnectModal === "pinterest" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <FaSquarePinterest />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">Pinterest</span>
                                    </>
                                )}
                                {showSocialConnectModal === "linkedin" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <FaLinkedin />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">LinkedIn</span>
                                    </>
                                )}
                                {showSocialConnectModal === "xtwitter" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <FaXTwitter />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">Twitter</span>
                                    </>
                                )}
                                {showSocialConnectModal === "youtube" && (
                                    <>
                                        <span className="f40 d-flex c-primary">
                                            <FaYoutube />
                                        </span>
                                        <span className="c-gray f20 graphik-reg">Youtube</span>
                                    </>
                                )}
                            </div>
                            <div className="dflexCenter justify-content-center mt-4 ">
                                {/* <span className="c-gray graphik-reg f14">Not Connected</span> */}
                                {showSocialConnectModal === "facebook" && (
                                    <>
                                        <FBLoginButton
                                            onSuccess={onFacebookSuccess}
                                            onFailure={(err) => onSocialError("Facebook", err)}
                                            isConnected={socialConnections.facebook}
                                        />

                                    </>
                                )}
                                {showSocialConnectModal === "instagram" && (
                                    <InstagramLoginButton
                                        onSuccess={onInstaSuccess}
                                        onFailure={(err) => onSocialError("Facebook", err)}
                                        isConnected={socialConnections.facebook}
                                    />
                                )}
                                {showSocialConnectModal === "tiktok" && (
                                    <TikTokConnect
                                        onSuccess={onTikTokSuccess}
                                        onFailure={(err) => onSocialError("TikTok", err)}
                                        isConnected={socialConnections.tiktok}
                                    />
                                )}
                                {showSocialConnectModal === "pinterest" && (
                                    <PinterestConnect
                                        onSuccess={onPinterestSuccess}
                                        onFailure={(err) => onSocialError("Pinterest", err)}
                                        isConnected={socialConnections.pinterest}
                                    />
                                )}
                                {showSocialConnectModal === "linkedin" && (
                                    <LinkedInLoginButton
                                        onSuccess={onLinkedInSuccess}
                                        onFailure={(err) => onSocialError("LinkedIn", err)}
                                        isConnected={socialConnections.linkedin}
                                    />
                                )}
                                {showSocialConnectModal === "xtwitter" && (
                                    <TwitterLoginButton
                                        onSuccess={onLinkedInSuccess}
                                        onFailure={(err) => onSocialError("LinkedIn", err)}
                                        isConnected={socialConnections.linkedin}
                                    />
                                )}
                                {showSocialConnectModal === "youtube" && (
                                    <Button
                                        label="Connect with YouTube"
                                        size="large"
                                        onClick={connectYouTubeAcc}
                                    />
                                )}
                            </div>

                            {/* Facebook Pages Dropdown */}
                            {showSocialConnectModal === "facebook" && facebookPages.length > 0 && (
                                <div className="mt-3">
                                    <SelectOne
                                    value={selectedFacebookPage}
                                    options={facebookPages}
                                    onChange={(opt) => setSelectedFacebookPage(opt as IpostFacebookAccountData)}
                                    variant="round"
                                    noOptionMessage='No pages available'
                                    placeholder="Select Facebook Page"
                                    />
                                    <div className="mt-3 text-end">
                                    <Button
                                        label="Save"
                                        size="medium"
                                        onClick={handlePageSelection}
                                        disabled={!selectedFacebookPage}
                                        isLoading={disconnectLoading}
                                    />
                                    </div>
                                </div>
                            )}

                            {/* Instagram Accounts Dropdown */}
                            {showSocialConnectModal === "instagram" && instagramAccounts.length > 0 && (
                                <div className="mt-3">
                                    <SelectOne
                                        value={selectedInstagramAccount}
                                        options={instagramAccounts}
                                        onChange={(selectedOption) => setSelectedInstagramAccount(selectedOption)}
                                        variant="round"
                                        noOptionMessage='No Instagram accounts available'
                                        placeholder="Select Instagram Account"
                                    />

                                    {/* Confirm button */}
                                    <div className="mt-3 text-end">
                                        <Button
                                            label="Save"
                                            size="medium"
                                            onClick={handleInstagramAccountSelection}
                                            disabled={!selectedInstagramAccount}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Loading states */}
                            {loadingPages && showSocialConnectModal === "facebook" && (
                                <div className="text-center mt-3">
                                    <p>Loading Facebook pages...</p>
                                </div>
                            )}

                            {loadingInstagramAccounts && showSocialConnectModal === "instagram" && (
                                <div className="text-center mt-3">
                                    <p>Loading Instagram accounts...</p>
                                </div>
                            )}
                        </div>
                    </>
                }
            />
            {/* Disconnect Social Media Account Modal */}
            <CommonModal
                setShow={setShowDeleteModal}
                show={showDeleteModal}
                Component={
                    <DisconnectModalComponent
                        setShow={setShowDeleteModal}
                        title={`${allowAccountDisconnect?.charAt(0).toUpperCase()}${allowAccountDisconnect?.slice(1)} Account`}
                        platform={allowAccountDisconnect}
                        onSubmit={handleDisconnectConfirm}
                        isLoading={disconnectLoading}
                    />
                }
            />

            <GmbSelectBusinessModal show={ShowGmbModal} setShow={setShowGmbModal} />
            
            {/* Instagram Test Post Modal */}
            {socialAccountConnections?.instagram?.access_token && (
                <InstagramTestPostModal 
                    show={showInstaTestModal} 
                    onHide={() => setShowInstaTestModal(false)}
                    userAccessToken={socialAccountConnections?.instagram?.access_token}
                    instagramAccountId={socialAccountConnections?.instagram?.meta?.pageId}
                />
            )}

            {showFBPostModal && (
                <FacebookPostModal
                    show={showFBPostModal}
                    onHide={() => setShowFBPostModal(false)}
                    pageAccessToken={socialAccountConnections?.facebook?.meta?.accessToken}
                    pageId={socialAccountConnections?.facebook?.meta?.value}
                />
            )}

        </div>
    )
}

export default AccountSync