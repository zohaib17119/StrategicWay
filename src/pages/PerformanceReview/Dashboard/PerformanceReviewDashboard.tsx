import React, { useEffect, useMemo, useState } from 'react';
import ProfileSidebar from './components/ProfileSidebar';
import TabNavigation from './components/TabNavigation';
import OverviewStats from './components/OverviewStats';
import PerformanceLineChart from './components/PerformanceLineChart';
import UserTasksTab from './components/UserTasksTab';
import Styles from './PerformanceReviewDashboard.module.scss';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { usePerformanceReviewDashboard } from 'src/hooks/form/usePerformanceReviewDashboard';
import SkeletonLoading from 'src/components/SkeletonLoading';
import PerformanceReviewChartSkeleton from 'src/components/SkeltonLoaders/PerformanceReviewChartSkeleton';
import PerformanceReviewStatsCardsSkeleton from 'src/components/SkeltonLoaders/PerformanceReviewStatsCardsSkeleton';
import ProfileServices from 'src/Services/profile.service';
import { getTodayDate } from 'src/utils/date';

const mockSkills = [
    { name: 'Writing', icon: '✍️' },
    { name: 'Spelling', icon: '📝' },
    { name: 'Proofreading', icon: '🔍' }
];

const mockExperiences = [
    { text: 'Being passed on a promotion', icon: '📈' },
    { text: 'Feeling isolated at work', icon: '🤝' },
    { text: 'Overcoming adversity', icon: '💪' }
];

const mockGroups = [
    { name: 'Woman', icon: '👩' },
    { name: 'LGBT+', icon: '🏳️‍🌈' },
    { name: 'Gamer', icon: '🎮' }
];

const STATUS_COLORS: Record<string, string> = {
    'NOT STARTED': '#666',
    'STARTED': '#D32F2F',
    'IN PROGRESS': '#F5A623',
    'ALMOST DONE': '#17a2b8',
    'COMPLETED': '#17a2b8',
    'BLOCKED': '#666'
};

const normalizeStatus = (status: string) => {
    return (status || '')
        .replace(/_/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();
};

const getStatusColor = (status: string) => {
    const normalized = normalizeStatus(status);
    if (normalized.includes('NOT') && normalized.includes('START')) return STATUS_COLORS['NOT STARTED'];
    if (normalized.includes('IN') && normalized.includes('PROGRESS')) return STATUS_COLORS['IN PROGRESS'];
    if (normalized.includes('ALMOST') && normalized.includes('DONE')) return STATUS_COLORS['ALMOST DONE'];
    if (normalized.includes('COMPLETE')) return STATUS_COLORS['COMPLETED'];
    if (normalized.includes('BLOCK')) return STATUS_COLORS['BLOCKED'];
    if (normalized.includes('START')) return STATUS_COLORS['STARTED'];
    return '#666';
};

const formatTabLabel = (tab: 'goals' | 'tasks', status: string) => {
    const normalized = normalizeStatus(status);
    const prefix = tab === 'goals' ? 'GOALS' : 'TASKS';
    if (!normalized) return prefix;
    if (normalized.startsWith(prefix)) return normalized;
    return `${prefix} ${normalized}`;
};

const formatTaskXAxisLabel = (date: Date) => {
    // Figma-style label: weekday on first line, Month Day on second line
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = date.getDate();
    return `${day}\n${month} ${dayNum}`;
};

const parseGraphDate = (raw?: string) => {
    if (!raw) return null;
    // When API returns YYYY-MM-DD, force local midnight to avoid timezone shifts.
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
        const d = new Date(`${raw}T00:00:00`);
        return Number.isNaN(d.getTime()) ? null : d;
    }
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
};

const PerformanceReviewDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'tasks'>('goals');
    const today = getTodayDate();
    const currentYear = new Date().getFullYear();
    const [fromDate, setFromDate] = useState(`${currentYear}-01-01`);
    const [toDate, setToDate] = useState(today);

    const params = useParams();
    const { store: statsStore, getGoalsStats, getTaskStats } = usePerformanceReviewDashboard();
    const userId = (params as any)?.id as string | undefined;

    const [profileUser, setProfileUser] = useState<any>(null);
    const [profileUserLoading, setProfileUserLoading] = useState(false);

    const isGoalsLoading = statsStore.goalsStatus === 'pending';
    const isTasksLoading = statsStore.tasksStatus === 'pending';
    const isActiveTabLoading = activeTab === 'goals' ? isGoalsLoading : isTasksLoading;

    useEffect(() => {
        const loadUser = async () => {
            if (!userId) return;
            try {
                setProfileUserLoading(true);
                const res = await ProfileServices.get(userId);
                setProfileUser(res?.data?.data || null);
            } catch (e) {
                setProfileUser(null);
            } finally {
                setProfileUserLoading(false);
            }
        };

        loadUser();
    }, [userId]);

    useEffect(() => {
        if (!userId) return;
        if (!fromDate || !toDate) return;

        if (activeTab === 'goals') {
            getGoalsStats({ startDate: fromDate, endDate: toDate, userId });
        } else {
            getTaskStats({ startDate: fromDate, endDate: toDate, userId });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeTab, fromDate, toDate, userId]);

    const goalsOverviewStats = useMemo(() => {
        const apiStats = statsStore.goals?.stats || [];
        return apiStats.map((s) => ({
            label: formatTabLabel('goals', s.status),
            value: `${Number(s.percentage ?? 0).toFixed(2)}%`,
            count: `${s.count ?? 0} Goals`,
            color: getStatusColor(s.status),
        }));
    }, [statsStore.goals?.stats]);

    const tasksOverviewStats = useMemo(() => {
        const apiStats = statsStore.tasks?.stats || [];
        return apiStats.map((s) => ({
            label: formatTabLabel('tasks', s.status),
            value: `${s.count ?? 0}`,
            count: `${Number(s.percentage ?? 0).toFixed(0)}% of Tasks`,
            color: getStatusColor(s.status),
        }));
    }, [statsStore.tasks?.stats]);

    const goalsChartData = useMemo(() => {
        const points = statsStore.goals?.graphStats || [];
        const labels: string[] = [];
        const data: number[] = [];
        points.forEach((p, idx) => {
            // Goals graph matches the existing Goals page style (1..N).
            labels.push(String(idx + 1));
            data.push(Number(p.percentage ?? 0));
        });
        return { labels, data };
    }, [statsStore.goals?.graphStats]);

    const tasksChartData = useMemo(() => {
        const points = statsStore.tasks?.graphStats || [];
        const sorted = [...points].sort((a: any, b: any) => {
            const aKey = (a?.dateISO || a?.createdAt || a?.date || '') as string;
            const bKey = (b?.dateISO || b?.createdAt || b?.date || '') as string;
            return aKey.localeCompare(bKey);
        });

        const labels: string[] = [];
        const data: number[] = [];
        sorted.forEach((p: any) => {
            const dateObj =
                parseGraphDate(p?.dateISO) ||
                parseGraphDate(p?.createdAt) ||
                parseGraphDate(p?.date);

            labels.push(dateObj ? formatTaskXAxisLabel(dateObj) : (p?.date || p?.title || ''));

            const value = p?.count ?? p?.taskCount ?? p?.percentage ?? 0;
            data.push(Number(value));
        });
        return { labels, data };
    }, [statsStore.tasks?.graphStats]);

    return (
        <div className={Styles.dashboard}>
            {/* Account Header */}
            {/* <div className={Styles.accountHeader}>
        <h1>Account</h1>
      </div> */}

            {/* Profile Header is provided by PerformanceReviewLayout */}

            {/* Main Content */}
            <div className={Styles.mainContent}>
                {/* Left Sidebar */}
                {/* <div className={Styles.leftSidebar}>
          <div className={Styles.sidebarSection}>
            <h3>Profile</h3>
            <ProfileSidebar 
              skills={mockSkills}
              experiences={mockExperiences}
              groups={mockGroups}
            />
          </div>
        </div> */}

                {/* Content Area */}
                <div className={Styles.contentArea}>
                    {/* Tab Navigation */}


                    {/* Chart and Overview */}
                    <div className={Styles.chartSection}>
                        <Row>
                            <Col md={6}>
                                <TabNavigation
                                    activeTab={activeTab}
                                    onTabChange={setActiveTab}
                                    fromDate={fromDate}
                                    toDate={toDate}
                                    onFromDateChange={setFromDate}
                                    onToDateChange={setToDate}
                                />
                                <div className={Styles.chartContainer}>
                                    <SkeletonLoading
                                        loaded={!isActiveTabLoading}
                                        loader={<PerformanceReviewChartSkeleton height={260} />}
                                    >
                                        <PerformanceLineChart
                                            data={activeTab === 'goals' ? goalsChartData.data : tasksChartData.data}
                                            labels={activeTab === 'goals' ? goalsChartData.labels : tasksChartData.labels}
                                            isTasksChart={activeTab === 'tasks'}
                                        />
                                    </SkeletonLoading>
                                </div>

                            </Col>
                            <Col md={6}>
                                <SkeletonLoading
                                    loaded={!isActiveTabLoading}
                                    loader={<PerformanceReviewStatsCardsSkeleton count={6} />}
                                >
                                    <OverviewStats
                                        stats={activeTab === 'goals' ? goalsOverviewStats : tasksOverviewStats}
                                    />
                                </SkeletonLoading>
                            </Col>
                        </Row>


                        
                    </div>

                    {/* Tasks Section */}
                    <div className={Styles.tasksSection}>
                        <h2>Tasks</h2>
                        <div className={Styles.tasksList}>
                            <UserTasksTab
                                user={
                                    profileUser
                                        ? {
                                              _id: profileUser?._id,
                                              firstName: profileUser?.firstName,
                                              lastName: profileUser?.lastName,
                                          }
                                        : null
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PerformanceReviewDashboard;
