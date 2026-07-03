import { FiSearch } from 'react-icons/fi';
import Loader from "src/components/Loader";
import Search from "src/components/common/Search";
import { IoChevronForward } from "react-icons/io5";
import { useSearch } from "src/hooks/form/useSearch";
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef, useCallback } from 'react';
import { HiOutlineBookOpen, HiOutlineBriefcase, HiOutlineClipboardDocumentList, HiOutlineCalendar, HiOutlineChatBubbleLeftRight, HiOutlineUserGroup, HiOutlineFolder, HiOutlineDocumentText, HiOutlineChartBar, HiOutlineAcademicCap, HiOutlineLightBulb, HiOutlineListBullet, HiOutlineNewspaper, HiOutlineCheckCircle, HiOutlineChatBubbleOvalLeftEllipsis, HiOutlineChatBubbleLeftEllipsis } from "react-icons/hi2";
import { domainConfig } from "src/hooks/useDomainConfig";

// Importing styles
import Styles from './style.module.scss'

const GlobalSearch = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // @ts-ignore
    const { globalSearch, store } = useSearch();

    const [searchQuery, setSearchQuery] = useState<string>('');
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isSearching, setIsSearching] = useState(false);
    const [isNavigating, setIsNavigating] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [accumulatedResults, setAccumulatedResults] = useState<Array<{ category: string; item: any }>>([]);
    const observerTarget = useRef<HTMLDivElement>(null);
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
    const perPage = 10;
    
    // Filter states - null means not selected (default)
    const [sortBy, setSortBy] = useState<string | null>(null);
    const [filterType, setFilterType] = useState<string[]>([]); // Changed to array for multi-select
    const [tempSelectedTypes, setTempSelectedTypes] = useState<string[]>([]); // Temporary selection while dropdown is open
    const [showSortDropdown, setShowSortDropdown] = useState(false);
    const [showTypeDropdown, setShowTypeDropdown] = useState(false);
    const sortDropdownRef = useRef<HTMLDivElement>(null);
    const typeDropdownRef = useRef<HTMLDivElement>(null);

    // Get search query from location state or URL params
    useEffect(() => {
        const stateQuery = (location.state as any)?.searchQuery || '';
        const urlParams = new URLSearchParams(location.search);
        const urlQuery = urlParams.get('q') || '';
        const initialQuery = stateQuery || urlQuery;
        const fromHeader = (location.state as any)?.fromHeader || false;

        if (initialQuery) {
            setSearchQuery(initialQuery);
        } else {
            // Clear search state if no query found
            setSearchQuery('');
            setAccumulatedResults([]);
            setCurrentPage(1);
            setIsSearching(false);
            setIsLoadingMore(false);
        }

        // If navigating from header, show loader until results arrive
        if (fromHeader) {
            setIsNavigating(true);
        }
    }, [location]);

    // Debounce search query - update debouncedSearchQuery after user stops typing for 500ms
    useEffect(() => {
        // Clear existing timer
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        // Set new timer
        debounceTimerRef.current = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
        }, 500); // 500ms delay

        // Cleanup on unmount or when searchQuery changes
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, [searchQuery]);

    // Fetch search results when debounced query changes (reset) or page changes (load more) or filters change
    useEffect(() => {
        if (debouncedSearchQuery.trim().length >= 2) {
            if (currentPage === 1) {
                // First page or new search - reset accumulated results
                setIsSearching(true);
                setAccumulatedResults([]);
            } else {
                // Loading more pages
                setIsLoadingMore(true);
            }
            
            const searchParams: any = {
                search: debouncedSearchQuery.trim(),
                page: currentPage,
                perPage: perPage
            };
            
            // Only send sortBy if it's explicitly selected (not null)
            if (sortBy) {
                searchParams.sortBy = sortBy;
            }
            
            // Only send filterType if there are selected types (not empty array)
            if (filterType && filterType.length > 0) {
                // Send comma-separated string of filter types
                searchParams.filterType = filterType.join(',');
            }
            
            globalSearch(searchParams).finally(() => {
                setIsSearching(false);
                setIsLoadingMore(false);
            });
        } else {
            // Clear results if search query is too short or empty
            setAccumulatedResults([]);
            setIsSearching(false);
            setIsLoadingMore(false);
        }
    }, [debouncedSearchQuery, currentPage, sortBy, filterType]);

    // Hide navigation loader when search results are loaded
    useEffect(() => {
        if (isNavigating && !isSearching && debouncedSearchQuery.trim().length >= 2) {
            // Results have arrived, hide loader after a brief delay for smooth transition
            const timer = setTimeout(() => {
                setIsNavigating(false);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isNavigating, isSearching, debouncedSearchQuery]);

    // Get category icon
    const getCategoryIcon = (category: string) => {
        const iconMap: { [key: string]: JSX.Element } = {
            courses: <HiOutlineBookOpen />,
            courseVideos: <HiOutlineAcademicCap />,
            campaigns: <HiOutlineChartBar />,
            contacts: <HiOutlineUserGroup />,
            directChats: <HiOutlineChatBubbleLeftRight />,
            departments: <HiOutlineBriefcase />,
            events: <HiOutlineCalendar />,
            groupChats: <HiOutlineChatBubbleOvalLeftEllipsis />,
            jobs: <HiOutlineBriefcase />,
            jobTitles: <HiOutlineBriefcase />,
            lessons: <HiOutlineBookOpen />,
            performanceGoals: <HiOutlineCheckCircle />,
            recommendations: <HiOutlineLightBulb />,
            sequences: <HiOutlineListBullet />,
            socialPosts: <HiOutlineNewspaper />,
            tasks: <HiOutlineClipboardDocumentList />,
            tasksComments: <HiOutlineChatBubbleLeftEllipsis />,
            workspaces: <HiOutlineBriefcase />,
            workspaceFiles: <HiOutlineDocumentText />,
            workspaceFolders: <HiOutlineFolder />,
            workspacePolls: <HiOutlineClipboardDocumentList />,
            subspaceChats: <HiOutlineChatBubbleOvalLeftEllipsis />,
            workspaceChats: <HiOutlineChatBubbleLeftEllipsis />,
            crmDeals: <HiOutlineBriefcase />,
            crmLists: <HiOutlineListBullet />,
            learningAI: <HiOutlineAcademicCap />,
            surveyTemplates: <HiOutlineClipboardDocumentList />,
            surveyTransmissions: <HiOutlineClipboardDocumentList />,
        };
        return iconMap[category] || <HiOutlineDocumentText />;
    };

    // Get category label
    const getCategoryLabel = (category: string) => {
        const labelMap: { [key: string]: string } = {
            courses: "COURSE",
            courseVideos: "COURSE VIDEO",
            campaigns: "CAMPAIGN",
            contacts: "CONTACT",
            directChats: "DIRECT CHAT",
            departments: "DEPARTMENT",
            events: "EVENT",
            groupChats: "GROUP CHAT",
            jobs: "JOB",
            jobTitles: "JOB TITLE",
            lessons: "LESSON",
            performanceGoals: "GOAL",
            recommendations: "RECOMMENDATION",
            sequences: "SEQUENCE",
            socialPosts: "POST",
            tasks: "TASK",
            tasksComments: "TASK COMMENT",
            workspaces: "WORKSPACE",
            workspaceFiles: "FILE",
            workspaceFolders: "FOLDER",
            workspacePolls: "POLL",
            subspaceChats: "SUBSPACE CHAT",
            workspaceChats: "WORKSPACE CHAT",
            crmDeals: "CRM DEAL",
            crmLists: "CRM LIST",
            learningAI: "LEARNING AI",
            surveyTemplates: "SURVEY",
            surveyTransmissions: "SURVEY",
        };
        return labelMap[category] || category.toUpperCase();
    };

    // Get item title/name
    const getItemTitle = (item: any, category: string) => {
        if (item.title) return item.title;
        if (item.name) return item.name;
        if (item.videoTitle) return item.videoTitle;
        if (item.groupName) return item.groupName;
        if (item.jobTitle) return item.jobTitle;
        if (item.question) return item.question;
        if (item.text) {
            const textContent = stripHtmlAndDecode(item.text);
            return textContent.substring(0, 50);
        }
        if (item.plan?.campaignName) return item.plan.campaignName;
        if (item.action) return item.action;
        return "Untitled";
    };

    // Helper function to strip HTML tags and decode HTML entities
    const stripHtmlAndDecode = (html: string): string => {
        if (!html) return '';
        return html
            .replace(/<[^>]*>/g, '') // Remove HTML tags
            .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
            .replace(/&amp;/g, '&') // Replace &amp; with &
            .replace(/&lt;/g, '<') // Replace &lt; with <
            .replace(/&gt;/g, '>') // Replace &gt; with >
            .replace(/&quot;/g, '"') // Replace &quot; with "
            .replace(/&#39;/g, "'") // Replace &#39; with '
            .replace(/&#x27;/g, "'") // Replace &#x27; with '
            .replace(/&#x2F;/g, '/') // Replace &#x2F; with /
            .replace(/\s+/g, ' ') // Replace multiple spaces with single space
            .trim();
    };

    // Get item description
    const getItemDescription = (item: any, category: string) => {
        // For courses, use description field
        if (category === 'courses') {
            const parts: string[] = [];
            if (item.title) parts.push(`Title: ${item.title}`);
            if (item.description) parts.push(`Course: ${item.description}`);
            return parts.join(' • ');
        }
        
        // For courseVideos, use courseDescription from the lookup
        if (category === 'courseVideos') {
            const parts: string[] = [];
            if (item.courseTitle) parts.push(`Title: ${item.courseTitle}`);
            if (item.courseDescription) parts.push(`Course: ${item.courseDescription}`);
            return parts.join(' • ');
        }
        
        // For taskComments, include task information
        if (category === 'tasksComments') {
            const parts: string[] = [];
            
            // Add task ID (last 6 characters) if available
            if (item.taskTaskId) {
                const taskIdStr = String(item.taskTaskId);
                const last6Chars = taskIdStr.length > 6 ? taskIdStr.slice(-6) : taskIdStr;
                parts.push(`ID: ${last6Chars}`);
            }
            
            // Add task title if available
            if (item.taskTitle) {
                parts.push(`Task: ${item.taskTitle}`);
            }
            
            if (item.text) {
                const textContent = stripHtmlAndDecode(item.text);
                if (textContent) {
                    parts.push(`Comment: ${textContent}`);
                }
            }
            
            return parts.join(' • ');
        }
        
        // For workspaceFiles, include workspace information
        if (category === 'workspaceFiles') {
            const parts: string[] = [];
            
            // Add workspace name if available
            if (item.workspaceName) {
                parts.push(`Workspace: ${item.workspaceName}`);
            }
            
            // Add workspace description if available
            if (item.workspaceDescription) {
                parts.push(item.workspaceDescription);
            }
            
            return parts.length > 0 ? parts.join(' • ') : '';
        }
        
        // For workspaceFolders, include workspace information
        if (category === 'workspaceFolders') {
            const parts: string[] = [];
            
            // Add workspace name if available
            if (item.workspaceName) {
                parts.push(`Workspace: ${item.workspaceName}`);
            }
            
            // Add workspace description if available
            if (item.workspaceDescription) {
                parts.push(item.workspaceDescription);
            }
            
            return parts.length > 0 ? parts.join(' • ') : '';
        }
        
        // For workspacePolls, include workspace information
        if (category === 'workspacePolls') {
            const parts: string[] = [];
            
            // Add workspace name if available
            if (item.workspaceName) {
                parts.push(`Workspace: ${item.workspaceName}`);
            }
            
            // Add workspace description if available
            if (item.workspaceDescription) {
                parts.push(item.workspaceDescription);
            }
            
            return parts.length > 0 ? parts.join(' • ') : '';
        }
        
        // For contacts, show detailed information
        if (category === 'contacts') {
            const parts: string[] = [];
            
            if (item.email) {
                parts.push(`Email: ${item.email}`);
            }
            
            if (item.phoneNumber) {
                parts.push(`Phone: ${item.phoneNumber}`);
            }
            
            if (item.jobTitle) {
                parts.push(`Job Title: ${item.jobTitle}`);
            }
            
            if (item.organization?.name) {
                parts.push(`Organization: ${item.organization.name}`);
            }
            
            // Add location information
            const locationParts: string[] = [];
            if (item.location?.city) locationParts.push(item.location.city);
            if (item.location?.state) locationParts.push(item.location.state);
            if (item.location?.country) locationParts.push(item.location.country);
            if (locationParts.length > 0) {
                parts.push(`Location: ${locationParts.join(', ')}`);
            }
            
            return parts.length > 0 ? parts.join(' • ') : '';
        }
        
        // For tasks, strip HTML tags from description
        if (category === 'tasks') {
            const parts: string[] = [];
            
            if (item.description) {
                const cleanDescription = stripHtmlAndDecode(item.description);
                if (cleanDescription) {
                    parts.push(cleanDescription);
                }
            }
            
            if (item.percentageDescription) {
                const cleanPercentageDesc = stripHtmlAndDecode(item.percentageDescription);
                if (cleanPercentageDesc && cleanPercentageDesc !== parts[0]) {
                    parts.push(cleanPercentageDesc);
                }
            }
            
            return parts.length > 0 ? parts.join(' • ') : '';
        }
        
        // For other categories, check standard fields and strip HTML if present
        if (item.description) {
            // Check if description contains HTML tags or entities
            if (/<[^>]+>/.test(item.description) || /&[#\w]+;/.test(item.description)) {
                return stripHtmlAndDecode(item.description);
            }
            return item.description;
        }
        if (item.text) {
            return stripHtmlAndDecode(item.text);
        }
        if (item.prompt) return item.prompt;
        if (item.actionDescription) return item.actionDescription;
        return '';
    };

    // Default image URL
    const DEFAULT_IMAGE_URL = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegicLogo.png';

    // Get item thumbnail/image
    const getItemThumbnail = (item: any, category: string) => {
        // Priority order for different categories
        if (category === 'courseVideos') {
            // For course videos, check thumbnail first (this is the main field)
            if (item.thumbnail) return item.thumbnail;
            // If no thumbnail, return default image (source/videoUrl are direct video file URLs)
            // Direct video URLs (like DigitalOcean Spaces) don't have extractable thumbnails
            return DEFAULT_IMAGE_URL;
        }

        if (category === 'lessons') {
            // For lessons, check thumbnail first
            if (item.thumbnail) return item.thumbnail;
            // videoUrl is a direct video file, can't extract thumbnail
            return DEFAULT_IMAGE_URL;
        }

        // For other categories, check standard image fields
        if (item.thumbnail) return item.thumbnail;
        if (item.photoUri) return item.photoUri;
        if (item.profilePicUrl) return item.profilePicUrl;
        if (item.imageUrl) return item.imageUrl;
        if (item.mediaUrl) return item.mediaUrl;
        if (item.url && category === 'workspaceFiles') {
            // For workspace files, check if it's an image file
            const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp'];
            const extension = item.extension?.toLowerCase() || '';
            if (imageExtensions.some(ext => extension.includes(ext))) {
                return item.url;
            }
        }

        // Return default image if no image found
        return DEFAULT_IMAGE_URL;
    };

    // Check if item has video (for showing video icon)
    const hasVideo = (item: any, category: string): boolean => {
        if (category === 'courseVideos') {
            return !!(item.source || item.videoUrl);
        }
        if (category === 'lessons') {
            return !!item.videoUrl;
        }
        return false;
    };

    // Handle result click
    const handleResultClick = (category: string, item: any) => {
        // Show loader immediately
        setIsNavigating(true);
        
        // Navigate based on category
        const navigationMap: { [key: string]: (item: any) => void } = {
            courses: (item) => {
                // Navigate based on course status
                if (item.status === 'PRIVATE') {
                    navigate(`/learning-course/${item._id}`);
                } else if (item.status === 'PUBLIC') {
                    navigate(`/interactive-learning-ai?id=${item._id}`);
                } else {
                    // Default fallback (PUBLIC or unknown status)
                    navigate(`/course/${item._id}`);
                }
            },
            courseVideos: (item) => {
                // Navigate based on course type from the related course
                const courseId = item.courseId;
                if (courseId) {
                    if (item.courseType === 'PRIVATE') {
                        navigate(`/learning-course/${courseId}`);
                    } else if (item.courseType === 'PUBLIC') {
                        navigate(`/interactive-learning-ai?id=${courseId}`);
                    } else {
                        // Default fallback (PUBLIC or unknown type)
                        navigate(`/course/${courseId}`);
                    }
                }
            },
            workspaces: (item) => {
                // Navigate to workspace files page with workspaceId
                navigate(`/workspacesfile/workspacefiles?id=${item._id}`);
            },
            workspaceFiles: (item) => {
                // Navigate to workspace files page with workspaceId from the file
                const workspaceId = item.workspaceId || item._id;
                let name = item.name;
                name = encodeURIComponent(name);
                navigate(`/workspacesfile/workspacefiles?id=${workspaceId}&search=${name}`);
            },
            workspaceFolders: (item) => {
                // Navigate to workspace files page with workspaceId from the folder
                const workspaceId = item.workspaceId || item._id;
                let name = item.name;
                name = encodeURIComponent(name);
                navigate(`/workspacesfile/workspacefiles?id=${workspaceId}&search=${name}`);
            },
            workspacePolls: (item) => {
                // Navigate to workspace files page with workspaceId from the poll
                const workspaceId = item.workspaceId || item._id;
                let name = item.name;
                name = encodeURIComponent(name);
                navigate(`/workspacesfile/workspacefiles?id=${workspaceId}&search=${name}`);
            },
            workspaceChats: (item) => {
                // Navigate to workspace messages page with workspaceId from the chat
                const workspaceId = item.workspaceId || item._id;
                navigate(`/messages/workspaces/${workspaceId}`);
            },
            subspaceChats: (item) => {
                // Navigate to subspace messages page with workspaceId and subspaceId
                const workspaceId = item.workspaceId;
                const subspaceId = item.subspaceId;
                if (workspaceId && subspaceId) {
                    navigate(`/messages/workspaces/${workspaceId}/subspaces/${subspaceId}`);
                }
            },
            directChats: (item) => {
                // Navigate to direct messages page with chatId
                const chatId = item.chatId;
                if (chatId) {
                    navigate(`/messages/direct/${chatId}`);
                }
            },
            events: (item) => navigate(`/event/${item._id}`),
            tasks: (item) => navigate(`/tasks?id=${item._id}&preview=true`),
            tasksComments: (item) => navigate(`/tasks?id=${item.taskId}&preview=true`),
            jobs: (item) => navigate(`/job/${item._id}`),
            contacts: (item) => navigate(`/crm/lead-details?id=${item._id}`),
            campaigns: (item) => navigate(`/campaign/detail/${item._id}`),
            performanceGoals: (item) => navigate(`/goaldetails?id=${item._id}`),
            crmLists: (item) => navigate(`/crm?tab=Lists&listId=${item._id}`),
            crmDeals: (item) => navigate(`/crm/deal-details?id=${item._id}`),
            surveyTemplates: (item) => navigate(`/surveys-tabs`),
            surveyTransmissions: (item) => navigate(`/surveys-tabs`),
            // Add more navigation mappings as needed
        };

        // Small delay to ensure loader is visible before navigation
        setTimeout(() => {
            const navigateFn = navigationMap[category];
            if (navigateFn) {
                navigateFn(item);
                // Keep loader visible for a short time to ensure smooth transition
                setTimeout(() => {
                    setIsNavigating(false);
                }, 500);
            } else {
                setIsNavigating(false);
            }
        }, 300);
    };

    // Process new search results and accumulate them
    useEffect(() => {
        // Only process when we have data and we're not currently loading
        if (!store.globalSearchResult?.data || isSearching || isLoadingMore) {
            return;
        }

        const results = store.globalSearchResult.data;
        const flattened: Array<{ category: string; item: any }> = [];

        if (!Array.isArray(results)) {
            return;
        }

        results.forEach((resultGroup: any) => {
            if (!resultGroup || typeof resultGroup !== 'object') return;

            const category = Object.keys(resultGroup)[0];
            const items = resultGroup[category] || [];

            if (Array.isArray(items)) {
                items.forEach((item: any) => {
                    flattened.push({ category, item });
                });
            }
        });

        if (flattened.length === 0) return;

        console.log('Processing results - Page:', currentPage, 'Results count:', flattened.length);

        if (currentPage === 1) {
            // First page - replace results
            setAccumulatedResults(flattened);
        } else {
            // Subsequent pages - append results (avoid duplicates)
            setAccumulatedResults(prev => {
                const existingIds = new Set(prev.map(r => `${r.category}-${r.item._id}`));
                const newResults = flattened.filter(r => !existingIds.has(`${r.category}-${r.item._id}`));
                console.log('Appending results - Previous:', prev.length, 'New:', newResults.length, 'Total:', prev.length + newResults.length);
                return [...prev, ...newResults];
            });
        }
    }, [store.globalSearchResult, currentPage, isSearching, isLoadingMore]);

    // Get pagination info
    const pagination = store.globalSearchResult?.pagination || {
        page: 1,
        perPage: perPage,
        total: 0,
        totalPages: 0
    };

    // Calculate if there are more results to load
    const hasMore = pagination.totalPages > 0 && currentPage < pagination.totalPages;
    const totalResults = pagination.total;
    const displayedCount = accumulatedResults.length;

    // Debug logging
    useEffect(() => {
        console.log('Search State:', {
            currentPage,
            totalPages: pagination.totalPages,
            hasMore,
            isLoadingMore,
            isSearching,
            displayedCount,
            totalResults,
            accumulatedResultsLength: accumulatedResults.length
        });
    }, [currentPage, pagination.totalPages, hasMore, isLoadingMore, isSearching, displayedCount, totalResults, accumulatedResults.length]);

    // Handle search input change
    const handleSearchChange = (value: string) => {
        setSearchQuery(value); // Preserve spaces in the input value
        setCurrentPage(1); // Reset to first page on new search
        setAccumulatedResults([]); // Clear accumulated results
        
        // Update URL - remove query param if input is cleared
        // For URL, we can trim leading/trailing spaces but preserve spaces in the middle
        const trimmedValue = value.trim();
        if (trimmedValue.length === 0) {
            navigate('/search', { replace: true });
        } else {
            // Preserve spaces in the middle of the search query for URL
            navigate(`/search?q=${encodeURIComponent(value)}`, { replace: true });
        }
    };

    // Handle search button click - immediately trigger search (bypass debounce)
    const handleSearchClick = () => {
        if (searchQuery.trim().length >= 2) {
            // Clear debounce timer and immediately set debounced query
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            setDebouncedSearchQuery(searchQuery);
            setCurrentPage(1);
            setAccumulatedResults([]); // Clear accumulated results
            // Update URL without navigation
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`, { replace: true });
        }
    };

    // Load more results when scrolling to bottom
    const loadMore = useCallback(() => {
        console.log('loadMore called:', { isLoadingMore, isSearching, hasMore, currentPage });
        if (!isLoadingMore && !isSearching && hasMore) {
            console.log('Loading next page:', currentPage + 1);
            setCurrentPage(prev => prev + 1);
        } else {
            console.log('Cannot load more - conditions not met');
        }
    }, [isLoadingMore, isSearching, hasMore, currentPage]);

    // Intersection Observer for infinite scroll
    useEffect(() => {
        // Only set up observer if we have more results to load
        if (!hasMore) return;

        const currentTarget = observerTarget.current;
        if (!currentTarget) {
            console.log('Observer target not found');
            return;
        }

        console.log('Setting up Intersection Observer');

        const observer = new IntersectionObserver(
            (entries) => {
                const isIntersecting = entries[0].isIntersecting;
                console.log('Intersection Observer callback:', {
                    isIntersecting,
                    hasMore,
                    isLoadingMore,
                    isSearching
                });

                if (isIntersecting && hasMore && !isLoadingMore && !isSearching) {
                    console.log('Intersection detected - loading more results');
                    loadMore();
                }
            },
            { 
                threshold: 0.1,
                rootMargin: '200px' // Trigger 200px before reaching the element
            }
        );

        observer.observe(currentTarget);
        console.log('Observer attached to element');

        return () => {
            console.log('Cleaning up observer');
            observer.unobserve(currentTarget);
            observer.disconnect();
        };
    }, [hasMore, isLoadingMore, isSearching, loadMore, accumulatedResults.length]);

    // Reset to page 1 when sortBy or filterType changes (main useEffect will trigger search)
    useEffect(() => {
        if (searchQuery.trim().length >= 2) {
            setCurrentPage(1);
            setAccumulatedResults([]);
        }
    }, [sortBy, filterType.length, searchQuery]);

    // Initialize tempSelectedTypes when dropdown opens
    useEffect(() => {
        if (showTypeDropdown) {
            setTempSelectedTypes([...filterType]);
        }
    }, [showTypeDropdown]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
                setShowSortDropdown(false);
            }
            if (typeDropdownRef.current && !typeDropdownRef.current.contains(event.target as Node)) {
                // Only apply filters if dropdown is open and there's a change
                if (showTypeDropdown) {
                    // Check if there's an actual change before applying
                    const hasChanged = !arraysEqual(tempSelectedTypes, filterType);
                    if (hasChanged) {
                        setFilterType([...tempSelectedTypes]);
                    }
                    setShowTypeDropdown(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showTypeDropdown, tempSelectedTypes, filterType]);

    // Sort options
    const sortOptions = [
        { value: 'bestMatch', label: 'Best Match' },
        { value: 'mostViewed', label: 'Most Viewed' },
        { value: 'newest', label: 'Newest' }
    ];

    // Type filter options - organized by sections
    const typeOptions = [
        // All Results
        { value: 'all', label: 'All Results', isSection: true },
        
        // People & Organization section
        { value: 'brandStrategy', label: 'Brand Strategy' },
        { value: 'cultureCheck', label: 'Culture Check' },
        { value: 'presentations', label: 'Presentations' },
        { value: 'peopleOrg', label: 'People & Organization', isSection: true },
        { value: 'surveys', label: 'Surveys' },
        { value: 'polls', label: 'Polls' },
        { value: 'courses', label: 'Courses' },
        { value: 'videos', label: 'Videos' },
        { value: 'users', label: 'Users' },
        { value: 'resourceGroups', label: 'Resource Groups' },
        { value: 'events', label: 'Events' },
        { value: 'posts', label: 'Posts' },
        { value: 'jobs', label: 'Jobs' },
        
        // Sales & Marketing section
        { value: 'salesMarketing', label: 'Sales & Marketing', isSection: true },
        { value: 'crm', label: 'CRM' },
        { value: 'contacts', label: 'Contacts' },
        { value: 'companies', label: 'Companies' },
        { value: 'deals', label: 'Deals' },
        { value: 'callCenter', label: 'Call Center' },
        { value: 'campaigns', label: 'Campaigns' },
        { value: 'socialStrategy', label: 'Social Strategy Engine' },
        
        // Operations section
        { value: 'operations', label: 'Operations', isSection: true },
        { value: 'performanceGoals', label: 'Performance Goals' },
        { value: 'workspaces', label: 'Workspaces' },
        { value: 'tasks', label: 'Tasks' },
        { value: 'sequences', label: 'Sequences' },
        
        // Customer Experience section
        { value: 'customerExperience', label: 'Customer Experience', isSection: true },
        
        // Technology & Digital section
        { value: 'techDigital', label: 'Technology & Digital', isSection: true },
        { value: 'digitalBuilder', label: 'Digital Builder' }
    ];

    // Get current sort label
    const getSortLabel = () => {
        return sortOptions.find(opt => opt.value === sortBy)?.label || 'Best Match';
    };

    // Get current type label
    const getTypeLabel = () => {
        if (filterType.length === 0) {
            return 'All Results';
        } else if (filterType.length === 1) {
            const option = typeOptions.find(opt => opt.value === filterType[0]);
            return option?.label || 'All Results';
        } else {
            return `${filterType.length} Types Selected`;
        }
    };

    // Helper function to check if two arrays are equal
    const arraysEqual = (a: string[], b: string[]): boolean => {
        if (a.length !== b.length) return false;
        const sortedA = [...a].sort();
        const sortedB = [...b].sort();
        return sortedA.every((val, index) => val === sortedB[index]);
    };

    // Apply filter types (called when clicking Done or outside) - only if changed
    const applyFilterTypes = () => {
        // Only update if there's an actual change
        if (!arraysEqual(tempSelectedTypes, filterType)) {
            setFilterType([...tempSelectedTypes]);
        }
        setShowTypeDropdown(false);
    };

    // Clear filter types
    const clearFilterTypes = () => {
        setTempSelectedTypes([]);
        setFilterType([]);
        setShowTypeDropdown(false);
    };

    // Toggle type selection in temporary state
    const toggleTypeSelection = (value: string) => {
        if (value === 'all') {
            // If "All Results" is clicked, clear all selections
            setTempSelectedTypes([]);
        } else {
            // Toggle the selection
            if (tempSelectedTypes.includes(value)) {
                setTempSelectedTypes(tempSelectedTypes.filter(t => t !== value));
            } else {
                setTempSelectedTypes([...tempSelectedTypes, value]);
            }
        }
    };

    // Map filter values to actual categories
    const getCategoryFromFilter = (filterValue: string): string[] => {
        const categoryMap: { [key: string]: string[] } = {
            'all': [],
            'brandStrategy': ['campaigns'],
            'cultureCheck': ['surveytemplates'],
            'presentations': ['workspaceFiles'],
            'surveys': ['surveytemplates', 'surveytransmissions'],
            'polls': ['workspacePolls'],
            'courses': ['courses'],
            'videos': ['courseVideos', 'lessons'],
            'users': ['contacts'],
            'resourceGroups': ['groupChats'],
            'events': ['events'],
            'posts': ['socialPosts'],
            'jobs': ['jobs', 'jobTitles'],
            'crm': ['crmLists', 'crmDeals'],
            'contacts': ['contacts'],
            'companies': ['contacts'],
            'deals': ['crmDeals'],
            'callCenter': ['contacts'],
            'campaigns': ['campaigns'],
            'socialStrategy': ['campaigns'],
            'performanceGoals': ['performanceGoals'],
            'workspaces': ['workspaces'],
            'tasks': ['tasks', 'tasksComments'],
            'sequences': ['sequences'],
            'digitalBuilder': ['learningAI']
        };
        return categoryMap[filterValue] || [];
    };

    // Results are already filtered and sorted by backend, so use accumulatedResults directly
    const filteredAndSortedResults = accumulatedResults;

    // Highlight search keyword in text
    const highlightKeyword = (text: string, keyword: string) => {
        if (!text || !keyword) return text;
        
        const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escapedKeyword})`, 'gi');
        const parts = text.split(regex);
        
        return parts.map((part, index) => {
            // Check if this part matches the keyword (case-insensitive)
            if (part.toLowerCase() === keyword.toLowerCase()) {
                return (
                    <span key={index} className={Styles.highlightedKeyword}>
                        {part}
                    </span>
                );
            }
            return <span key={index}>{part}</span>;
        });
    };

    // Tooltip component with highlighted keyword
    const TooltipWithHighlight = ({ text, keyword, children, maxLength }: { text: string; keyword: string; children: React.ReactNode; maxLength?: number }) => {
        const isTruncated = maxLength ? text.length > maxLength : false;
        const displayText = maxLength && text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
        
        if (!isTruncated) {
            return <>{children}</>;
        }

        const tooltipContent = (
            <Tooltip id={`tooltip-${text.substring(0, 10)}`} className={Styles.customTooltip}>
                <div className={Styles.tooltipContent}>
                    {highlightKeyword(text, keyword)}
                </div>
            </Tooltip>
        );

        return (
            <OverlayTrigger
                placement="top"
                overlay={tooltipContent}
                trigger={['hover', 'focus']}
            >
                <span className={Styles.tooltipTrigger}>
                    {children}
                </span>
            </OverlayTrigger>
        );
    };

    return (
        <>
            {(isNavigating || (isSearching && currentPage === 1) || isLoadingMore) && (
                <div className={Styles.navigationLoaderOverlay}>
                    <Loader />
                </div>
            )}
            <header className={`d-flex justify-content-between mb-4`}>
                <h1 className={`${Styles.search_header}`}>Search Results</h1>
            </header>

            <section className={`${Styles.filters_section} d-flex align-items-center`}>
                <div className={Styles.filter_item_wrapper} ref={sortDropdownRef}>
                    <div 
                        className={`${Styles.filter_item} ${showSortDropdown ? Styles.filter_item_active : ''} ${sortBy ? Styles.filter_item_has_filter : ''}`}
                        onClick={() => {
                            setShowSortDropdown(!showSortDropdown);
                            setShowTypeDropdown(false);
                        }}
                    >
                        <span>{getSortLabel()}</span>
                        <span className={Styles.filter_icon}>
                            <IoChevronForward />
                        </span>
                    </div>
                    {showSortDropdown && (
                        <div className={Styles.filter_dropdown}>
                            {sortOptions.map((option) => (
                                <div
                                    key={option.value}
                                    className={`${Styles.filter_dropdown_item} ${sortBy === option.value ? Styles.filter_dropdown_item_active : ''}`}
                                    onClick={() => {
                                        // Toggle: if already selected, unselect (set to null), otherwise select
                                        if (sortBy === option.value) {
                                            setSortBy(null);
                                        } else {
                                            setSortBy(option.value);
                                        }
                                        setShowSortDropdown(false);
                                    }}
                                >
                                    {option.label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className={Styles.filter_item_wrapper} ref={typeDropdownRef}>
                    <div 
                        className={`${Styles.filter_item} ${showTypeDropdown ? Styles.filter_item_active : ''} ${filterType.length > 0 ? Styles.filter_item_has_filter : ''}`}
                        onClick={() => {
                            setShowTypeDropdown(!showTypeDropdown);
                            setShowSortDropdown(false);
                        }}
                    >
                        <span>{getTypeLabel()}</span>
                        <span className={Styles.filter_icon}>
                            <IoChevronForward />
                        </span>
                    </div>
                    {showTypeDropdown && (
                        <div className={Styles.filter_dropdown_multi}>
                            {typeOptions.map((option, index) => {
                                if (option.isSection) {
                                    return (
                                        <div
                                            key={option.value}
                                            className={Styles.filter_dropdown_section}
                                        >
                                            {option.label}
                                        </div>
                                    );
                                }
                                const isSelected = tempSelectedTypes.includes(option.value);
                                return (
                                    <div
                                        key={option.value}
                                        className={`${Styles.filter_dropdown_item} ${isSelected ? Styles.filter_dropdown_item_active : ''}`}
                                        onClick={() => {
                                            toggleTypeSelection(option.value);
                                        }}
                                    >
                                        {option.label}
                                    </div>
                                );
                            })}
                            <div className={Styles.filter_dropdown_footer}>
                                <button
                                    className={Styles.filter_clear_button}
                                    onClick={clearFilterTypes}
                                >
                                    Clear
                                </button>
                                <button
                                    className={Styles.filter_done_button}
                                    onClick={applyFilterTypes}
                                >
                                    Done
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <hr className={Styles.divider} />

            <div className={Styles.search_input_wrapper}>
                <Search
                    placeholder={`Search ${domainConfig.brandName}...`}
                    icon={true}
                    variant="search1"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter' && searchQuery.trim().length >= 2) {
                            handleSearchClick();
                        }
                    }}
                    buttonFunc={handleSearchClick}
                />
            </div>

            {searchQuery.trim().length >= 2 && (
                <>
                    {isSearching && currentPage === 1 ? (
                        <div className={Styles.results_info}>Searching...</div>
                    ) : filteredAndSortedResults.length > 0 ? (
                        <div className={Styles.results_info}>
                            {filterType.length > 0 ? (
                                <>Showing {filteredAndSortedResults.length} {filteredAndSortedResults.length === 1 ? 'result' : 'results'} for <span className={Styles.search_query_highlight}>"{searchQuery}"</span></>
                            ) : (
                                <>Showing {displayedCount} of {totalResults} results for <span className={Styles.search_query_highlight}>"{searchQuery}"</span></>
                            )}
                        </div>
                    ) : !isSearching ? (
                        <div className={Styles.empty_state}>
                            <div className={Styles.empty_state_icon}>
                                <FiSearch />
                            </div>
                            <h2 className={Styles.empty_state_title}>No Results Found</h2>
                            <p className={Styles.empty_state_description}>
                                {filterType.length > 0 ? (
                                    <>No results found for <span className={Styles.search_query_highlight}>"{searchQuery}"</span> with the selected filter. Try adjusting your filters or search terms.</>
                                ) : (
                                    <>We couldn't find any results for <span className={Styles.search_query_highlight}>"{searchQuery}"</span>. Try adjusting your search terms or explore the suggestions below.</>
                                )}
                            </p>
                        </div>
                    ) : null}

                    {filteredAndSortedResults.length > 0 && (
                        <>
                            {filteredAndSortedResults.map((result, index) => {
                                const { category, item } = result;
                                const thumbnail = getItemThumbnail(item, category);
                                const title = getItemTitle(item, category);
                                const description = getItemDescription(item, category);
                                const isVideo = hasVideo(item, category);

                                return (
                                    <section
                                        key={`${category}-${item._id}-${index}`}
                                        className={`${Styles.search_result_item}`}
                                        onClick={() => handleResultClick(category, item)}
                                    >
                                        <div className={`${Styles.search_results}`}>
                                            <div className={Styles.image_container}>
                                                <img
                                                    fetchPriority="high"
                                                    decoding="async"
                                                    loading="lazy"
                                                    src={thumbnail || DEFAULT_IMAGE_URL}
                                                    alt={title}
                                                    className={Styles.result_image}
                                                    onError={(e) => {
                                                        // Fallback to default image if image fails
                                                        if (e.currentTarget.src !== DEFAULT_IMAGE_URL) {
                                                            e.currentTarget.src = DEFAULT_IMAGE_URL;
                                                        }
                                                    }}
                                                />
                                                {isVideo && thumbnail && thumbnail !== DEFAULT_IMAGE_URL && (
                                                    <div className={Styles.video_overlay}>
                                                        <svg
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="white"
                                                            className={Styles.play_icon}
                                                        >
                                                            <path d="M8 5v14l11-7z" />
                                                        </svg>
                                                    </div>
                                                )}
                                                {isVideo && (!thumbnail || thumbnail === DEFAULT_IMAGE_URL) && (
                                                    <div className={Styles.video_badge}>
                                                        <svg
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="white"
                                                            className={Styles.video_play_icon}
                                                        >
                                                            <path d="M8 5v14l11-7z" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </div>
                                            <div className={Styles.content_wrapper}>
                                                <div className={`${Styles.search_result_title}`}>
                                                    <span>{getCategoryLabel(category)}</span>
                                                    <TooltipWithHighlight text={title} keyword={searchQuery} maxLength={60}>
                                                        <h3>{highlightKeyword(
                                                            title.length > 60 ? `${title.substring(0, 60)}...` : title,
                                                            searchQuery
                                                        )}</h3>
                                                    </TooltipWithHighlight>
                                                </div>
                                                {description && (
                                                    <div className={Styles.description_wrapper}>
                                                        <TooltipWithHighlight text={description} keyword={searchQuery} maxLength={200}>
                                                            <p className={`${Styles.search_description}`}>
                                                                {highlightKeyword(
                                                                    description.length > 200 ? `${description.substring(0, 200)}...` : description,
                                                                    searchQuery
                                                                )}
                                                            </p>
                                                        </TooltipWithHighlight>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </section>
                                );
                            })}

                            {/* Infinite scroll trigger - always render when hasMore, even if empty */}
                            {hasMore ? (
                                <div ref={observerTarget} className={Styles.infiniteScrollTrigger}>
                                    {isLoadingMore ? (
                                        <div className={Styles.loadMoreText}>
                                            Loading more results...
                                        </div>
                                    ) : (
                                        <div style={{ minHeight: '20px' }}></div>
                                    )}
                                </div>
                            ) : null}

                            {!hasMore && accumulatedResults.length > 0 && (
                                <div className={Styles.endOfResults}>
                                    <p>You've reached the end of the results</p>
                                </div>
                            )}
                        </>
                    )}
                </>
            )}

            {searchQuery.trim().length < 2 && (
                <div className={Styles.empty_state}>
                    <div className={Styles.empty_state_icon}>
                        <FiSearch />
                    </div>
                    <h2 className={Styles.empty_state_title}>Start Your Search</h2>
                    <p className={Styles.empty_state_description}>
                        Enter at least 2 characters in the search bar above to find courses, tasks, files, contacts, and more across {domainConfig.brandName}.
                    </p>
                </div>
            )}
        </>
    )
}

export default GlobalSearch