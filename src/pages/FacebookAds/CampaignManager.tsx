import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { getAdCampaigns, getAds, getFacebookPages, getPagePosts, createCampaignWorkflow, boostPost, getAdAccountInstagramAccounts, getInstagramAccountMedia } from 'src/utils/FacebookAdsFunc';
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button';
import './CreateCampaign.css'; 
import './CampaignManager.css';

interface CampaignManagerProps {
    campaignId: string;
    initialCampaignData?: any;
    adAccountId: string;
    onBack: () => void;
}

type PostType = 'image' | 'video' | 'post' | 'instagram_post'; // 'post' = facebook boost, 'instagram_post' = instagram boost

interface PagePost {
    id: string;
    message?: string;
    created_time?: string;
    full_picture?: string;
    caption?: string; // for instagram
    mediaUrl?: string; // for instagram (camelCase)
    thumbnailUrl?: string; // for instagram (camelCase)
    timestamp?: string; // for instagram
    permalink?: string; // for instagram
}

interface InstagramAccount {
    value: string;
    label: string;
}

const CampaignManager: React.FC<CampaignManagerProps> = ({ 
    campaignId: propCampaignId, 
    initialCampaignData,
    adAccountId, 
    onBack 
}) => {
    const [campaignId, setCampaignId] = useState(propCampaignId);
    const [campaign, setCampaign] = useState<any>(initialCampaignData || null);
    const [ads, setAds] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [showAddPost, setShowAddPost] = useState(false);
    
    // Local state for new posts being added (locally) before activation
    const [localPosts, setLocalPosts] = useState<any[]>([]);
    
    // Form state for new post
    const [postType, setPostType] = useState<PostType>('image');
    const [caption, setCaption] = useState('');
    const [mediaUrl, setMediaUrl] = useState(''); // URL for image/video
    const [postId, setPostId] = useState(''); // For boosting existing post
    
    // New fields for image/video schema
    const [link, setLink] = useState(''); // for image
    const [videoMessage, setVideoMessage] = useState(''); // for video
    const [thumbnailUrl, setThumbnailUrl] = useState(''); // for video
    
    // Boost campaign options
    const [boostBudget, setBoostBudget] = useState<number>(5.00); 
    const [boostDuration, setBoostDuration] = useState<number>(7); // days
    
    // Page Selection State
    const [pages, setPages] = useState<any[]>([]);
    const [selectedPageId, setSelectedPageId] = useState<string>('');
    
    // Page Posts State (for boost existing post)
    const [pagePosts, setPagePosts] = useState<PagePost[]>([]);
    const [loadingPosts, setLoadingPosts] = useState(false);

    // Instagram Boost States
    const [instagramAccounts, setInstagramAccounts] = useState<InstagramAccount[]>([]);
    const [instagramAccountsLoadedForAdAccount, setInstagramAccountsLoadedForAdAccount] = useState<string>('');
    const [selectedInstagramAccountId, setSelectedInstagramAccountId] = useState<string>('');
    const [instagramMedia, setInstagramMedia] = useState<PagePost[]>([]);
    const [loadingInstagramMedia, setLoadingInstagramMedia] = useState(false);
    const [selectedInstagramMediaId, setSelectedInstagramMediaId] = useState<string>('');
    const [selectedInstagramPageId, setSelectedInstagramPageId] = useState<string>('');

    const resolveValidPageId = (candidate?: string) => {
        if (candidate && pages.some(p => p.id === candidate)) return candidate;
        if (selectedPageId && pages.some(p => p.id === selectedPageId)) return selectedPageId;
        return pages[0]?.id || '';
    };

    useEffect(() => {
        if (campaignId) {
            fetchCampaignData();
        } else if (initialCampaignData) {
            setCampaign(initialCampaignData);
        }
        fetchPages();
    }, [campaignId, initialCampaignData]);

    // Fetch posts when page selection changes and postType is 'post'
    useEffect(() => {
        if (postType === 'post' && selectedPageId) {
            fetchPagePosts(selectedPageId);
        }
    }, [selectedPageId, postType]);

    useEffect(() => {
        if (postType === 'instagram_post') {
            fetchInstagramAccountsOnce();
        }
    }, [postType, adAccountId]);

    // Fetch Instagram media when account changes
    useEffect(() => {
        if (postType === 'instagram_post' && selectedInstagramAccountId) {
            fetchInstaMedia(selectedInstagramAccountId);
        }
    }, [selectedInstagramAccountId, postType]);

    useEffect(() => {
        if (postType !== 'instagram_post' || pages.length === 0) return;
        const resolved = resolveValidPageId(selectedInstagramPageId);
        if (resolved !== selectedInstagramPageId) {
            setSelectedInstagramPageId(resolved);
        }
    }, [pages, postType, selectedInstagramPageId, selectedPageId]);

    const fetchInstagramAccountsOnce = async () => {
        if (!adAccountId) {
            toast.error("Missing ad account. Please select an ad account first.");
            setInstagramAccounts([]);
            setSelectedInstagramAccountId('');
            return;
        }
        if (instagramAccounts.length > 0 && instagramAccountsLoadedForAdAccount === adAccountId) return;
        setLoadingPosts(true);
        try {
            const accounts = await getAdAccountInstagramAccounts(adAccountId);
            const mappedAccounts: InstagramAccount[] = (accounts || [])
                .map((acc: any) => ({
                    value: String(acc?.id || acc?.value || ''),
                    label: acc?.username || acc?.label || `IG ${acc?.id || ''}`,
                }))
                .filter((acc: InstagramAccount) => !!acc.value);
            console.log("[MetaAds] Fetched IG Accounts:", mappedAccounts);
            setInstagramAccounts(mappedAccounts);
            setInstagramAccountsLoadedForAdAccount(adAccountId);
            if (mappedAccounts.length > 0) {
                console.log("[MetaAds] Setting initial IG Account:", mappedAccounts[0]);
                setSelectedInstagramAccountId(mappedAccounts[0].value);
            } else {
                setSelectedInstagramAccountId('');
            }
        } catch (error) {
            console.error("Failed to fetch Instagram accounts", error);
            toast.error("Failed to fetch Instagram accounts");
        } finally {
            setLoadingPosts(false);
        }
    };

    const fetchInstaMedia = async (accountId: string) => {
        if (!accountId) {
            toast.error("Missing Instagram account. Please select an Instagram account first.");
            setInstagramMedia([]);
            setSelectedInstagramMediaId('');
            return;
        }
        setLoadingInstagramMedia(true);
        try {
            const media = await getInstagramAccountMedia(accountId, 25);
            const mappedMedia: PagePost[] = (media || []).map((item: any) => ({
                id: item?.id,
                caption: item?.caption,
                mediaUrl: item?.media_url || item?.mediaUrl,
                thumbnailUrl: item?.thumbnail_url || item?.thumbnailUrl,
                permalink: item?.permalink,
                timestamp: item?.timestamp,
            }));
            setInstagramMedia(mappedMedia);
            if (mappedMedia.length > 0) {
                setSelectedInstagramMediaId(mappedMedia[0].id);
            } else {
                setSelectedInstagramMediaId('');
                toast.error("No media found for this Instagram account.");
            }
        } catch (error) {
            console.error("Failed to fetch Instagram media", error);
            toast.error("Failed to fetch Instagram media");
            setInstagramMedia([]);
        } finally {
            setLoadingInstagramMedia(false);
        }
    };

    const fetchPages = async () => {
        try {
            const pagesData = await getFacebookPages();
            setPages(pagesData || []);
            if (pagesData && pagesData.length > 0) {
                setSelectedPageId(pagesData[0].id);
            }
        } catch (error) {
            console.error("Failed to fetch pages", error);
        }
    };

    const fetchPagePosts = async (pageId: string) => {
        setLoadingPosts(true);
        try {
            const posts = await getPagePosts(pageId);
            setPagePosts(posts || []);
            // Auto-select first post if available
            if (posts && posts.length > 0) {
                setPostId(posts[0].id);
            } else {
                setPostId('');
            }
        } catch (error) {
            console.error("Failed to fetch page posts", error);
            setPagePosts([]);
        } finally {
            setLoadingPosts(false);
        }
    };

    const fetchCampaignData = async () => {
        if (!campaignId) return;
        setLoading(true);
        try {
            // Fetch campaign details
            const resp = await getAdCampaigns(adAccountId);
            const found = resp?.find((c: any) => c.id === campaignId);
            setCampaign(found);

            // Fetch ads
            const campaignAds = await getAds(campaignId);
            setAds(campaignAds || []);

        } catch (error) {
            console.error(error);
            toast.error("Failed to load campaign data");
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setShowAddPost(false);
        setCaption('');
        setMediaUrl('');
        setPostId('');
        setLink('');
        setVideoMessage('');
        setThumbnailUrl('');
        setPostType('image');
        setPagePosts([]);
        setInstagramMedia([]);
        setSelectedInstagramMediaId('');
        setSelectedInstagramAccountId('');
        setInstagramAccountsLoadedForAdAccount('');
    };

    const handlePageChange = (pageId: string) => {
        setSelectedPageId(pageId);
    };

    const handleAddPost = async () => {
        // Validation
        if (postType === 'post') {
            if (!selectedPageId || !postId) {
                toast.error("Please select a page and post");
                return;
            }
        } else if (postType === 'image') {
            if (!caption.trim() || !mediaUrl.trim() || !link.trim()) {
                toast.error("Please provide caption, image URL, and destination link");
                return;
            }
        } else if (postType === 'video') {
            if (!caption.trim() || !mediaUrl.trim() || !videoMessage.trim() || !thumbnailUrl.trim()) {
                toast.error("Please provide caption, video URL, message, and thumbnail URL");
                return;
            }
        } else if (postType === 'instagram_post') {
            const resolvedInstagramPageId = resolveValidPageId(selectedInstagramPageId);
            if (!selectedInstagramAccountId || !selectedInstagramMediaId || !resolvedInstagramPageId) {
                toast.error("Please select an Instagram account, post, and linked Facebook page");
                return;
            }
        }

        // If it's a new campaign (no ID), add to local list
        if (!campaignId) {
            let newLocalPost: any;
            if (postType === 'post') {
                newLocalPost = { type: 'post', postId, pageId: selectedPageId };
            } else if (postType === 'image') {
                newLocalPost = { type: 'image', url: mediaUrl.trim(), caption: caption.trim(), pageId: selectedPageId, link: link.trim() };
            } else if (postType === 'video') {
                newLocalPost = { type: 'video', url: mediaUrl.trim(), caption: caption.trim(), pageId: selectedPageId, message: videoMessage.trim(), thumbnailUrl: thumbnailUrl.trim() };
            } else {
                const resolvedInstagramPageId = resolveValidPageId(selectedInstagramPageId);
                newLocalPost = { 
                    type: 'instagram_post', 
                    instagramMediaId: selectedInstagramMediaId, 
                    instagramAccountId: selectedInstagramAccountId,
                    pageId: resolvedInstagramPageId,
                    link: instagramMedia.find(m => m.id === selectedInstagramMediaId)?.permalink || '',
                };
            }
            
            setLocalPosts([...localPosts, newLocalPost]);
            toast.success("Post added to campaign draft");
            resetForm();
            return;
        }

        // Otherwise, add to existing campaign via API
        setLoading(true);
        try {
            const pageIdForAccessToken = postType === 'instagram_post'
                ? resolveValidPageId(selectedInstagramPageId)
                : selectedPageId;
            const selectedPage = pages.find(p => p.id === pageIdForAccessToken);
            const pageAccessToken = selectedPage?.access_token || '';

            if (postType === 'post') {
                await boostPost({
                    pageId: selectedPageId,
                    postId: postId,
                    adAccountId,
                    pageAccessToken,
                    campaignOptions: {
                        budget: boostBudget * 100, // Converts to cents
                        duration: boostDuration
                    }
                });
            } else {
                let postPayload: any;
                if (postType === 'image') {
                    postPayload = { type: 'image' as const, url: mediaUrl.trim(), caption: caption.trim(), pageId: selectedPageId || undefined, link: link.trim() };
                } else if (postType === 'video') {
                    postPayload = { type: 'video' as const, url: mediaUrl.trim(), caption: caption.trim(), pageId: selectedPageId || undefined, message: videoMessage.trim(), thumbnailUrl: thumbnailUrl.trim() };
                } else {
                    const resolvedInstagramPageId = resolveValidPageId(selectedInstagramPageId);
                    postPayload = { 
                        type: 'instagram_post' as const, 
                        instagramMediaId: selectedInstagramMediaId, 
                        instagramAccountId: selectedInstagramAccountId,
                        pageId: resolvedInstagramPageId,
                        link: instagramMedia.find(m => m.id === selectedInstagramMediaId)?.permalink || '',
                    };
                }

                await createCampaignWorkflow({
                    accessToken: pageAccessToken,
                    adAccountId,
                    campaignName: campaign?.name || 'Campaign',
                    campaignObjective: campaign?.objective || 'OUTCOME_ENGAGEMENT',
                    budget: Number(campaign?.daily_budget || 1000),
                    audience: { geo_locations: { countries: ['US'] } },
                    posts: [postPayload]
                });
            }
            toast.success("Post added successfully!");
            resetForm();
            fetchCampaignData();
        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || "Failed to add post");
        } finally {
            setLoading(false);
        }
    };

    const handleActivate = async () => {
        if (!campaignId && localPosts.length === 0) {
            toast.error("Please add at least one post before activating");
            return;
        }

        if (campaignId) {
            // Already activated, just go back
            onBack();
            return;
        }

        setLoading(true);
        try {
            // Try to get page token from the first post's page
            const firstPost = localPosts[0];
            const pageIdToUse = firstPost?.pageId || selectedInstagramPageId || selectedPageId;
            const selectedPage = pages.find(p => p.id === pageIdToUse);
            const pageAccessToken = selectedPage?.access_token || '';

            await createCampaignWorkflow({
                accessToken: pageAccessToken,
                adAccountId,
                campaignName: campaign?.name || 'New Campaign',
                campaignObjective: campaign?.objective || 'OUTCOME_ENGAGEMENT',
                budget: Number(campaign?.daily_budget || 1000),
                audience: { geo_locations: { countries: ['US'] } },
                posts: localPosts
            });

            toast.success("Campaign created and activated successfully!");
            onBack();
        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || "Activation failed");
        } finally {
            setLoading(false);
        }
    };

    // Helper to truncate post message for display
    const truncateMessage = (message: string | undefined, maxLength: number = 60) => {
        if (!message) return 'No caption';
        return message.length > maxLength ? message.substring(0, maxLength) + '...' : message;
    };

    // Format date for display
    const formatPostDate = (dateString: string | undefined) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    if (loading && !campaign) return <div>Loading...</div>;

    return (
        <div className="create-campaign-container">
            {/* Header */}
            <div className="campaign-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Heading label="Campaign Manager" variant="heading1" className="campaign-title" />
                    <Button label="Back" onClick={onBack} variant="outline" size="small" />
                </div>
            </div>

            {/* Campaign Type Badge */}
             <div className="campaign-selectors">
                 <div className="campaign-type-badge">
                    <i className="bi bi-briefcase"></i>
                    <span>Recruiting Campaign</span>
                </div>
            </div>

            {/* Campaign Summary */}
            {campaign && (
                <div className="campaign-summary-card">
                    <div className="summary-row">
                        <div className="summary-item">
                            <label>Campaign Name</label>
                            <div className="value-row">
                                <span>{campaign.name}</span>
                                <button className="change-link">Change</button>
                            </div>
                        </div>
                        <div className="summary-item">
                            <label>Budget</label>
                            <div className="value-row">
                                <span>${((campaign.daily_budget || 0) / 100).toLocaleString()}</span>
                                <button className="change-link">Change</button>
                            </div>
                        </div>
                    </div>
                    <div className="summary-row">
                        <div className="summary-item">
                            <label>Campaign Objective</label>
                            <div className="value-row">
                                <span>{campaign.objective}</span>
                                <button className="change-link">Change</button>
                            </div>
                        </div>
                         <div className="summary-item">
                            <label>Audience</label>
                            <div className="value-row">
                                <span>Use custom or lookalike audiences</span>
                                <button className="change-link">Change</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Campaign Posts */}
            <div className="campaign-posts-section">
                <h3 className="section-title">Campaign Posts</h3>
                
                {/* AI Suggestions Chips */}
                <div className="ai-chips">
                    <button className="ai-chip">Add posts for the rest of August</button>
                    <button className="ai-chip">Suggest optimal posting times</button>
                </div>

                {/* Posts List */}
                <div className="posts-list">
                    {/* Fetched ads */}
                    {ads.map((ad, index) => (
                        <div key={ad.id} className="post-item">
                            <div className="drag-handle">☰</div>
                            <div className="post-number">{index + 1}</div>
                            <div className="post-content">
                                <div className="post-type-badge">
                                    {ad.creative?.object_story_spec?.video_data ? 'VIDEO POST' : 
                                     ad.creative?.object_story_spec?.link_data?.image_hash ? 'IMAGE POST' : 'BOOSTED POST'}
                                </div>
                                <div className="post-details">
                                    <strong>{ad.name}</strong>
                                    <p className="post-preview-text">
                                        {ad.creative?.object_story_spec?.link_data?.message || 
                                         ad.creative?.object_story_spec?.video_data?.message ||
                                         "No text"}
                                    </p>
                                </div>
                            </div>
                            <div className="post-actions">
                                <button className="icon-btn"><i className="bi bi-pencil"></i></button>
                                <button className="icon-btn"><i className="bi bi-x-lg"></i></button>
                            </div>
                        </div>
                    ))}

                    {/* Local pending posts */}
                    {localPosts.map((post, index) => (
                        <div key={index} className="post-item pending">
                            <div className="drag-handle">☰</div>
                            <div className="post-number">{ads.length + index + 1}</div>
                            <div className="post-content">
                                <div className="post-type-badge pending">PENDING {post.type.toUpperCase()}</div>
                                <div className="post-details">
                                    <strong>Draft Post</strong>
                                    <p className="post-preview-text">
                                        {post.caption || post.postId || "Draft"}
                                    </p>
                                </div>
                            </div>
                            <div className="post-actions">
                                <button className="icon-btn" onClick={() => setLocalPosts(localPosts.filter((_, i) => i !== index))}>
                                    <i className="bi bi-x-lg"></i>
                                </button>
                            </div>
                        </div>
                    ))}
                    
                    {ads.length === 0 && localPosts.length === 0 && <div className="no-posts">No posts yet.</div>}
                </div>

                {/* Add Post Form */}
                {!showAddPost ? (
                    <button 
                        className="add-post-btn"
                        onClick={() => setShowAddPost(true)}
                    >
                        + Add Post
                    </button>
                ) : (
                    <div className="add-post-form">
                        <h4>New Post</h4>
                        
                        {/* Post Type Selector */}
                        <div className="post-type-selector">
                            <label className={`type-option ${postType === 'image' ? 'active' : ''}`}>
                                <input 
                                    type="radio" 
                                    name="postType" 
                                    value="image"
                                    checked={postType === 'image'}
                                    onChange={() => setPostType('image')}
                                />
                                Image Post
                            </label>
                            <label className={`type-option ${postType === 'video' ? 'active' : ''}`}>
                                <input 
                                    type="radio" 
                                    name="postType" 
                                    value="video"
                                    checked={postType === 'video'}
                                    onChange={() => setPostType('video')}
                                />
                                Video Post
                            </label>
                            <label className={`type-option ${postType === 'post' ? 'active' : ''}`}>
                                <input 
                                    type="radio" 
                                    name="postType" 
                                    value="post"
                                    checked={postType === 'post'}
                                    onChange={() => setPostType('post')}
                                />
                                Boost FB Post
                            </label>
                            <label className={`type-option ${postType === 'instagram_post' ? 'active' : ''}`}>
                                <input 
                                    type="radio" 
                                    name="postType" 
                                    value="instagram_post"
                                    checked={postType === 'instagram_post'}
                                    onChange={() => setPostType('instagram_post')}
                                />
                                Boost IG Post
                            </label>
                        </div>

                        {/* Conditional Fields based on Post Type */}
                        {postType === 'post' ? (
                            <>
                                {/* Boost Existing Post: Page Selection + Post Selector */}
                                <div className="form-field">
                                    <label className="field-label">Select Facebook Page</label>
                                    <select 
                                        className="field-input"
                                        value={selectedPageId}
                                        onChange={(e) => handlePageChange(e.target.value)}
                                    >
                                        {pages.length === 0 && <option value="">No pages available</option>}
                                        {pages.map(page => (
                                            <option key={page.id} value={page.id}>
                                                {page.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-field">
                                    <label className="field-label">Select Post to Boost</label>
                                    {loadingPosts ? (
                                        <div className="loading-posts">Loading posts...</div>
                                    ) : pagePosts.length === 0 ? (
                                        <div className="no-posts-message">
                                            <p>No posts found on this page.</p>
                                            <small>Make sure you have published posts on this Facebook Page.</small>
                                        </div>
                                    ) : (
                                        <select 
                                            className="field-input post-select"
                                            value={postId}
                                            onChange={(e) => setPostId(e.target.value)}
                                        >
                                            {pagePosts.map(post => (
                                                <option key={post.id} value={post.id}>
                                                    {formatPostDate(post.created_time)} - {truncateMessage(post.message)}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                    
                                    {/* Show selected post preview */}
                                    {postId && pagePosts.length > 0 && (
                                        <div className="selected-post-preview">
                                            {(() => {
                                                const selectedPost = pagePosts.find(p => p.id === postId);
                                                if (!selectedPost) return null;
                                                return (
                                                    <div className="post-preview-card">
                                                        {selectedPost.full_picture && (
                                                            <img 
                                                                src={selectedPost.full_picture} 
                                                                alt="Post preview" 
                                                                className="post-preview-image"
                                                            />
                                                        )}
                                                        <p className="post-preview-message">
                                                            {selectedPost.message || 'No caption'}
                                                        </p>
                                                    </div>
                                                );
                                            })()}
                                        </div>
                                    )}
                                </div>

                                {/* Campaign Options for Boost */}
                                <div className="boost-options">
                                    <h5 className="options-title">Campaign Options</h5>
                                    <div className="options-row">
                                        <div className="form-field">
                                            <label className="field-label">Budget ($)</label>
                                            <input 
                                                type="number"
                                                className="field-input"
                                                placeholder="5.00"
                                                min="1"
                                                value={boostBudget}
                                                onChange={(e) => setBoostBudget(Number(e.target.value))}
                                            />
                                            <small className="field-hint">Daily budget for the boost</small>
                                        </div>
                                        <div className="form-field">
                                            <label className="field-label">Duration (days)</label>
                                            <input 
                                                type="number"
                                                className="field-input"
                                                placeholder="7"
                                                min="1"
                                                max="90"
                                                value={boostDuration}
                                                onChange={(e) => setBoostDuration(Number(e.target.value))}
                                            />
                                            <small className="field-hint">How long to run the boost</small>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : postType === 'instagram_post' ? (
                            <>
                                {/* Instagram Boost Existing Post */}
                                <div className="form-field">
                                    <label className="field-label">Select Instagram Account</label>
                                    <select 
                                        className="field-input"
                                        value={selectedInstagramAccountId}
                                        onChange={(e) => {
                                            const accId = e.target.value;
                                            setSelectedInstagramAccountId(accId);
                                        }}
                                    >
                                        {instagramAccounts.length === 0 && <option value="">No accounts available</option>}
                                        {instagramAccounts.map(acc => (
                                            <option key={acc.value} value={acc.value}>
                                                {acc.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-field">
                                    <label className="field-label">Linked Facebook Page (for ad delivery)</label>
                                    <select 
                                        className="field-input"
                                        value={selectedInstagramPageId}
                                        onChange={(e) => setSelectedInstagramPageId(e.target.value)}
                                    >
                                        {pages.length === 0 && <option value="">No pages available</option>}
                                        {pages.map(page => (
                                            <option key={page.id} value={page.id}>
                                                {page.name}
                                            </option>
                                        ))}
                                    </select>
                                    <small className="field-hint">Select the Facebook Page linked to this Instagram account.</small>
                                </div>

                                <div className="form-field">
                                    <label className="field-label">Select Instagram Post to Boost</label>
                                    {loadingInstagramMedia ? (
                                        <div className="loading-posts">Loading media...</div>
                                    ) : instagramMedia.length === 0 ? (
                                        <div className="no-posts-message">
                                            <p>No media found on this account.</p>
                                        </div>
                                    ) : (
                                        <div className="instagram-media-grid">
                                            {instagramMedia.map(item => (
                                                <div 
                                                    key={item.id} 
                                                    className={`media-item ${selectedInstagramMediaId === item.id ? 'selected' : ''}`}
                                                    onClick={() => {
                                                        console.log("selected instagramMedia", item);
                                                        setSelectedInstagramMediaId(item.id);
                                                    }}
                                                >
                                                    <img 
                                                        src={item.thumbnailUrl || item.mediaUrl} 
                                                        alt={item.caption || "Instagram Post"} 
                                                        className="media-thumbnail"
                                                    />
                                                    <div className="media-info">
                                                        <span className="media-date">{formatPostDate(item.timestamp)}</span>
                                                        <p className="media-caption">{truncateMessage(item.caption, 40)}</p>
                                                    </div>
                                                    {selectedInstagramMediaId === item.id && <div className="selected-overlay"><i className="bi bi-check-circle-fill"></i></div>}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Image/Video Post: URL + Caption */}
                                <div className="form-field">
                                    <label className="field-label">Caption</label>
                                    <textarea 
                                        placeholder="Write your post caption..." 
                                        value={caption}
                                        onChange={e => setCaption(e.target.value)}
                                        className="field-input"
                                        rows={3}
                                    />
                                </div>

                                <div className="form-field">
                                    <label className="field-label">
                                        {postType === 'image' ? 'Image URL' : 'Video URL'}
                                    </label>
                                    <input 
                                        type="url"
                                        className="field-input"
                                        placeholder={postType === 'image' 
                                            ? "https://example.com/image.jpg" 
                                            : "https://example.com/video.mp4"
                                        }
                                        value={mediaUrl}
                                        onChange={(e) => setMediaUrl(e.target.value)}
                                    />
                                </div>

                                {postType === 'image' && (
                                    <div className="form-field">
                                        <label className="field-label">Destination Link (URL)</label>
                                        <input 
                                            type="url"
                                            className="field-input"
                                            placeholder="https://yourwebsite.com/promo"
                                            value={link}
                                            onChange={(e) => setLink(e.target.value)}
                                        />
                                    </div>
                                )}

                                {postType === 'video' && (
                                    <>
                                        <div className="form-field">
                                            <label className="field-label">Video Message</label>
                                            <textarea 
                                                placeholder="Write a message for your video..." 
                                                value={videoMessage}
                                                onChange={e => setVideoMessage(e.target.value)}
                                                className="field-input"
                                                rows={2}
                                            />
                                        </div>
                                        <div className="form-field">
                                            <label className="field-label">Thumbnail URL</label>
                                            <input 
                                                type="url"
                                                className="field-input"
                                                placeholder="https://example.com/thumbnail.jpg"
                                                value={thumbnailUrl}
                                                onChange={(e) => setThumbnailUrl(e.target.value)}
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Optional: Page Selection for new posts */}
                                {pages.length > 0 && (
                                    <div className="form-field">
                                        <label className="field-label">Facebook Page (optional)</label>
                                        <select 
                                            className="field-input"
                                            value={selectedPageId}
                                            onChange={(e) => setSelectedPageId(e.target.value)}
                                        >
                                            <option value="">Auto-select first page</option>
                                            {pages.map(page => (
                                                <option key={page.id} value={page.id}>
                                                    {page.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </>
                        )}

                        <div className="form-actions">
                            <Button label="Cancel" onClick={resetForm} variant="outline" size="small"/>
                            <Button 
                                label={loading ? 'Processing...' : (campaignId ? 'Save Post' : 'Add to Draft')} 
                                onClick={handleAddPost} 
                                variant="primary" 
                                size="small" 
                                disabled={loading || (postType === 'post' && loadingPosts) || (postType === 'instagram_post' && (loadingPosts || loadingInstagramMedia))} 
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Activate Button */}
            <div className="activate-section">
                <Button 
                    label={loading ? 'Activating...' : (campaignId ? 'Done' : 'Activate Campaign')} 
                    onClick={handleActivate} 
                    variant="primary" 
                    className="activate-btn" 
                    disabled={loading || (!campaignId && localPosts.length === 0)}
                />
            </div>
        </div>
    );
};

export default CampaignManager;
