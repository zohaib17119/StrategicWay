import React, { useState } from 'react'
import {
    FiFileText,
    FiClock,
    FiCheckCircle,
    FiUsers,
    FiActivity,
    FiBarChart2,
    FiCalendar,
    FiAward,
    FiDownload,
    FiRefreshCw
} from 'react-icons/fi'
import Styles from './styles.module.scss'
import { FaDownload } from 'react-icons/fa6'

interface ReportCard {
    id: string
    title: string
    description: string
    icon: React.ReactNode
    lastRun: string
    records: string
    status?: 'completed' | 'pending'
}

interface DownloadItem {
    name: string
    date: string
    size: string
    status: 'completed' | 'pending' | 'failed'
}

const Reports = () => {
    const [selectedCourse, setSelectedCourse] = useState('All Courses')
    const [selectedDateRange, setSelectedDateRange] = useState('Last 30 days')
    const [customDate, setCustomDate] = useState('')
    const [runningReports, setRunningReports] = useState<Set<string>>(new Set())

    const reportCards: ReportCard[] = [
        {
            id: 'missing-assignments',
            title: 'Missing Assignments',
            description: 'Students with incomplete or missing assignments across all courses',
            icon: <FiFileText size={20} />,
            lastRun: 'Last ran: 2 hours ago',
            records: '~136 records'
        },
        {
            id: 'late-assignments',
            title: 'Late Assignments',
            description: 'Assignments submitted after the due date with timestamps',
            icon: <FiClock size={20} />,
            lastRun: 'Last ran: 4 hours ago',
            records: '~89 records'
        },
        {
            id: 'excused-assignments',
            title: 'Excused Assignments',
            description: 'Students with excused assignments and exemption reasons',
            icon: <FiCheckCircle size={20} />,
            lastRun: 'Last ran: 1 day ago',
            records: '~34 records'
        },
        {
            id: 'class-roster',
            title: 'Class Roster',
            description: 'Complete student enrollment data with contact information',
            icon: <FiUsers size={20} />,
            lastRun: 'Last ran: 6 hours ago',
            records: '~2,847 records'
        },
        {
            id: 'course-activity',
            title: 'Course Activity',
            description: 'Student engagement metrics and learning analytics',
            icon: <FiActivity size={20} />,
            lastRun: 'Last ran: 1 hour ago',
            records: '~5,676 records'
        },
        {
            id: 'grade-report',
            title: 'Grade Report',
            description: 'Comprehensive grade data with assignment breakdowns',
            icon: <FiBarChart2 size={20} />,
            lastRun: 'Last ran: 3 hours ago',
            records: '~3,934 records'
        },
        {
            id: 'attendance-report',
            title: 'Attendance Report',
            description: 'Student attendance records and participation tracking',
            icon: <FiCalendar size={20} />,
            lastRun: 'Last ran: 5 hours ago',
            records: '~12,456 records'
        },
        {
            id: 'course-completion',
            title: 'Course Completion',
            description: 'Student progress and completion rates by course',
            icon: <FiAward size={20} />,
            lastRun: 'Last ran: 8 hours ago',
            records: '~1,523 records'
        }
    ]

    const [recentDownloads, setRecentDownloads] = useState<DownloadItem[]>([
        {
            name: 'Grade Report',
            date: '2024-10-01 14:30',
            size: '2.3 MB',
            status: 'completed'
        },
        {
            name: 'Missing Assignments',
            date: '2024-10-01 12:15',
            size: '856 KB',
            status: 'completed'
        },
        {
            name: 'Course Activity',
            date: '2024-10-01 09:45',
            size: '4.1 MB',
            status: 'completed'
        }
    ])

    const handleRunReport = async (reportId: string, reportTitle: string) => {
        setRunningReports(prev => new Set(prev).add(reportId))

        try {
            await new Promise(resolve => setTimeout(resolve, 2000))

            const newDownload: DownloadItem = {
                name: reportTitle,
                date: new Date().toLocaleString('en-CA', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                }).replace(', ', ' '),
                size: `${(Math.random() * 5 + 0.5).toFixed(1)} MB`,
                status: 'completed'
            }

            setRecentDownloads(prev => [newDownload, ...prev.slice(0, 4)])
        } catch (error) {
            console.error('Error running report:', error)
        } finally {
            setRunningReports(prev => {
                const newSet = new Set(prev)
                newSet.delete(reportId)
                return newSet
            })
        }
    }

    const handleFilterChange = (filterType: string, value: string) => {
        switch (filterType) {
            case 'course':
                setSelectedCourse(value)
                break
            case 'dateRange':
                setSelectedDateRange(value)
                if (value !== 'Custom') {
                    setCustomDate('')
                }
                break
            case 'customDate':
                setCustomDate(value)
                break
        }
    }

    const ReportFilterSection = () => (
        <div className={Styles.reportFilters}>
            <div className={Styles.filterRow}>
                <div className={Styles.filterGroup}>
                    <label className={Styles.filterLabel}>Course</label>
                    <select
                        className={Styles.filterSelect}
                        value={selectedCourse}
                        onChange={(e) => handleFilterChange('course', e.target.value)}
                    >
                        <option value="All Courses">All Courses</option>
                        <option value="Mathematics 101">Mathematics 101</option>
                        <option value="English Literature">English Literature</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Biology 201">Biology 201</option>
                        <option value="History 150">History 150</option>
                    </select>
                </div>

                <div className={Styles.filterGroup}>
                    <label className={Styles.filterLabel}>Date Range</label>
                    <select
                        className={Styles.filterSelect}
                        value={selectedDateRange}
                        onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                    >
                        <option value="Last 30 days">Last 30 days</option>
                        <option value="Last 7 days">Last 7 days</option>
                        <option value="Last 90 days">Last 90 days</option>
                        <option value="This semester">This semester</option>
                        <option value="Custom">Custom</option>
                    </select>
                </div>

                <div className={Styles.filterGroup}>
                    <label className={Styles.filterLabel}>Custom Date</label>
                    <input
                        type="date"
                        className={Styles.filterInput}
                        value={customDate}
                        onChange={(e) => handleFilterChange('customDate', e.target.value)}
                        disabled={selectedDateRange !== 'Custom'}
                    />
                </div>
            </div>
        </div>
    )

    const ReportCardComponent = ({ report }: { report: ReportCard }) => {
        const isRunning = runningReports.has(report.id)

        return (
            <div className={Styles.reportCard}>
                <div className={Styles.reportCardHeader}>
                    <div className={Styles.reportIcon} style={{ backgroundColor: "var(--secondary)" }}>
                        {report.icon}
                    </div>
                    <div className={Styles.reportInfo}>
                        <h3 className={Styles.reportTitle}>{report.title}</h3>
                        <p className={Styles.reportDescription}>{report.description}</p>
                    </div>
                </div>

                <div className={Styles.reportMeta}>
                    <div className={Styles.reportStats}>
                        <span className={Styles.lastRun}>{report.lastRun}</span>
                        <span className={Styles.records}>{report.records}</span>
                    </div>
                    <button
                        className={`${Styles.runReportBtn} ${isRunning ? Styles.running : ''}`}
                        onClick={() => handleRunReport(report.id, report.title)}
                        disabled={isRunning}
                    >
                        <FaDownload />
                        {isRunning ? (
                            <>
                                <span className={Styles.spinner}></span>
                                Running...
                            </>
                        ) : (
                            'Run Report'
                        )}
                    </button>
                </div>
            </div>
        )
    }

    const RecentDownloadsSection = () => (
        <div className={Styles.recentDownloads}>
            <h3 className={Styles.sectionTitle}>Recent Downloads</h3>
            <p className={Styles.sectionSubtitle}>Your recent report downloads and their status</p>

            <div className={Styles.downloadsList}>
                {recentDownloads.length > 0 ? (
                    recentDownloads.map((download, index) => (
                        <div key={`${download.name}-${index}`} className={Styles.downloadItem}>
                            <div className={Styles.downloadIcon}>
                                <FiDownload size={18} />
                            </div>
                            <div className={Styles.downloadInfo}>
                                <div className={Styles.downloadName}>{download.name}</div>
                                <div className={Styles.downloadMeta}>
                                    {download.date} • {download.size}
                                </div>
                            </div>
                            <div className={Styles.downloadStatus}>
                                <span className={`${Styles.statusBadge} ${Styles[download.status]}`}>
                                    {download.status === 'completed' && 'Completed'}
                                    {download.status === 'pending' && 'Pending'}
                                    {download.status === 'failed' && 'Failed'}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className={Styles.emptyState}>
                        <p>No recent downloads found. Run a report to get started.</p>
                    </div>
                )}
            </div>
        </div>
    )

    return (
        <div className={Styles.reportsContainer}>
            <div className={Styles.reportsHeader}>
                <div className='d-flex justify-content-between align-items-center w-100'>
                    <div>
                        <h1 className={Styles.pageTitle}>Generate Reports</h1>
                        <p className={Styles.pageSubtitle}>Run reports as CSV with near real-time data</p>

                    </div>
                    <div className={Styles.lastUpdated}>
                        <FiRefreshCw className={Styles.updateIcon} size={16} />
                        Last updated: 5 min ago
                    </div>
                </div>

            </div>

            <ReportFilterSection />

            <div className="container-fluid">
                <div className="row">
                    {reportCards.map((report) => (
                        <div key={report.id} className="col-xl-6 col-lg-6 col-md-12 mb-4 px-0">
                            <ReportCardComponent report={report} />
                        </div>
                    ))}
                </div>
            </div>

            <RecentDownloadsSection />
        </div>
    )
}

export default Reports