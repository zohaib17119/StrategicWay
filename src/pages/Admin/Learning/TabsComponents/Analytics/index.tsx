import { useState, useMemo, useEffect} from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from 'recharts'
import {
  FiPlus,
  FiUsers,
  FiSettings,
  FiBookOpen,
  FiSpeaker,
  FiAward,
  FiClock,
  FiTrendingUp,
} from 'react-icons/fi'
import { HiOutlineDocumentReport } from 'react-icons/hi'
import { GiTrophyCup, GiMedal } from 'react-icons/gi'
import { useAnalytics } from 'src/hooks/useAnalytics'
import Styles from './styles.module.scss'
import { useNavigate } from 'react-router'

const Analytics = () => {
  const navigate = useNavigate();

  const [selectedCourse, setSelectedCourse] = useState('all')
  
  // Use the analytics API hook
  const { analyticsData, isLoading, isFetching, isError, error } = useAnalytics()
  
 useEffect(() => {
    if (error) {
      console.log('API Error:', error);
    }
    console.log('=== END DEBUG INFO ===');
  }, [analyticsData, isLoading, isFetching, isError, error]);

  const coursePerformanceData = [
    { course: 'Course A', enrolled: 300, completed: 250, inProgress: 50 },
    { course: 'Course B', enrolled: 250, completed: 180, inProgress: 70 },
    { course: 'Course C', enrolled: 400, completed: 350, inProgress: 50 },
    { course: 'Course D', enrolled: 180, completed: 120, inProgress: 60 },
    { course: 'Course E', enrolled: 320, completed: 280, inProgress: 40 },
    { course: 'Course F', enrolled: 150, completed: 100, inProgress: 50 }
  ]

  // Create course performance data from API
  const getCoursePerformanceFromAPI = () => {
    if (analyticsData?.performance && analyticsData.performance.length > 0) {
      return analyticsData.performance.map(course => ({
        course: course.title || 'Unknown Course',
        enrolled: course.enrollments || 0,
        completed: course.completions || 0,
        inProgress: course.inProgress || 0
      }));
    }
    return []; // fallback to static data
  };

  const engagementData = [
    { month: 'Feb', active: 800, newUsers: 200 },
    { month: 'Mar', active: 1200, newUsers: 300 },
    { month: 'Apr', active: 1600, newUsers: 350 },
    { month: 'May', active: 1800, newUsers: 400 },
    { month: 'Jun', active: 2000, newUsers: 450 },
    { month: 'Jul', active: 2200, newUsers: 500 },
    { month: 'Aug', active: 2400, newUsers: 520 },
    { month: 'Sep', active: 2600, newUsers: 540 },
    { month: 'Oct', active: 2800, newUsers: 560 }
  ]

  // Create engagement data from API trends
  const getEngagementDataFromAPI = () => {
    if (analyticsData?.trends?.series && analyticsData.trends.series.length > 0) {
      return analyticsData.trends.series.map(item => ({
        date: item.date ? new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Unknown',
        activeLearners: item.activeLearners || 0,
        views: item.views || 0,
        newUsers: item.newUsers ||0,
      }));
    }
    return []; // fallback to static data
  };

  const allGradesData = {
    'all': {
      algebra1: [
        [78, 85, 92, 67, 88, 95, 72, 81, 89, 76],
        [82, 88, 89, 72, 91, 87, 78, 84, 92, 79],
        [85, 92, 88, 76, 85, 93, 81, 87, 94, 83],
        [87, 89, 91, 78, 88, 90, 83, 85, 96, 81],
        [90, 85, 88, 81, 90, 87, 85, 89, 93, 84],
        [88, 91, 85, 79, 87, 92, 84, 88, 95, 86]
      ],
      algebra2: [
        [82, 79, 88, 91, 76, 83, 90, 77, 85, 89],
        [85, 85, 92, 88, 81, 89, 86, 83, 87, 91],
        [88, 91, 85, 82, 89, 87, 94, 86, 90, 84],
        [91, 87, 89, 85, 92, 88, 84, 90, 93, 86],
        [89, 89, 92, 87, 88, 91, 89, 87, 95, 90],
        [92, 86, 88, 91, 85, 87, 92, 89, 94, 88]
      ],

    },
    'algebra1': {
      algebra1: [
        [78, 85, 92, 67, 88, 95, 72, 81, 89, 76],
        [82, 88, 89, 72, 91, 87, 78, 84, 92, 79],
        [85, 92, 88, 76, 85, 93, 81, 87, 94, 83],
        [87, 89, 91, 78, 88, 90, 83, 85, 96, 81],
        [90, 85, 88, 81, 90, 87, 85, 89, 93, 84],
        [88, 91, 85, 79, 87, 92, 84, 88, 95, 86]
      ]
    },
    'algebra2': {
      algebra2: [
        [82, 79, 88, 91, 76, 83, 90, 77, 85, 89],
        [85, 85, 92, 88, 81, 89, 86, 83, 87, 91],
        [88, 91, 85, 82, 89, 87, 94, 86, 90, 84],
        [91, 87, 89, 85, 92, 88, 84, 90, 93, 86],
        [89, 89, 92, 87, 88, 91, 89, 87, 95, 90],
        [92, 86, 88, 91, 85, 87, 92, 89, 94, 88]
      ]
    },
  }

  const { scatterData, courseStats } = useMemo(() => {
    const currentData = allGradesData[selectedCourse]
    const subjects = Object.keys(currentData)

    const scatter = []
    subjects.forEach(subject => {
      currentData[subject].forEach((grades, assignmentIndex) => {
        grades.forEach(grade => {
          scatter.push({
            x: assignmentIndex + 1,
            y: grade,
            subject: subject.charAt(0).toUpperCase() + subject.slice(1)
          })
        })
      })
    })

    const allGrades = []
    subjects.forEach(subject => {
      currentData[subject].forEach(assignment => {
        allGrades.push(...assignment)
      })
    })

    const average = allGrades.length > 0 ? allGrades.reduce((sum, grade) => sum + grade, 0) / allGrades.length : 0
    const aGrades = allGrades.filter(grade => grade >= 90).length
    const bGrades = allGrades.filter(grade => grade >= 80 && grade < 90).length
    const cGrades = allGrades.filter(grade => grade >= 70 && grade < 80).length
    const belowC = allGrades.filter(grade => grade < 70).length



    return {
      scatterData: scatter,
      courseStats: {
        average: average,
        aGrades,
        bGrades,
        cGrades,
        belowC
      }
    }
  }, [selectedCourse])

  const progressData = [
    { name: 'Completed', value: 65, color: "var(--primary)" },
    { name: 'In Progress', value: 25, color: "var(--secondary)" },
    { name: 'Not Started', value: 10, color: '#E5E7EB' }
  ]

  // Create progress data from API globalDistribution
  const getProgressDataFromAPI = () => {
    if (analyticsData?.globalDistribution) {
      const { completed, inProgress, notStarted } = analyticsData.globalDistribution;
      return [
        { name: 'Completed', value: completed || 0, color: "var(--primary)" },
        { name: 'In Progress', value: inProgress || 0, color: "var(--secondary)" },
        { name: 'Not Started', value: notStarted || 0, color: '#E5E7EB' }
      ];
    }
    return []; // fallback to static data
  };

  // Helper function to calculate time difference
  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffMs = now.getTime() - activityTime.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      return `${diffMins} minutes ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else {
      return `${diffDays} days ago`;
    }
  };

  // Helper function to get user initials
  const getUserInitials = (firstName: string, lastName: string) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  const recentActivity = [
    {
      name: 'Sarah Johnson',
      action: 'completed Algebra II',
      time: '4 hours ago',
      status: 'completion',
      initials: 'SJ'
    },
    {
      name: 'Michael Chen',
      action: 'enrolled in Linear Algebra',
      time: '5 hours ago',
      status: 'enrollment',
      initials: 'MC'
    },
    {
      name: 'Emma Davis',
      action: 'submitted assignment for Pre-Algebra',
      time: '6 hours ago',
      status: 'submission',
      initials: 'ED'
    },
    {
      name: 'James Wilson',
      action: 'completed Algebra I',
      time: '8 hours ago',
      status: 'completion',
      initials: 'JW'
    },
    {
      name: 'Lisa Martinez',
      action: 'started Advanced Algebra',
      time: '1 day ago',
      status: 'start',
      initials: 'LM'
    }
  ]

  const topPerformers = [
    { name: 'Alex Thompson', courses: 8, average: 98, rank: 1, initials: 'AT', badge: '98%' },
    { name: 'Maria Rodriguez', courses: 6, average: 94, rank: 2, initials: 'MR', badge: '94%' },
    { name: 'David Kim', courses: 8, average: 92, rank: 3, initials: 'DK', badge: '92%' },
    { name: 'Jennifer Lee', courses: 6, average: 90, rank: 4, initials: 'JL', badge: '90%' },
    { name: 'Robert Brown', courses: 5, average: 89, rank: 5, initials: 'RB', badge: '89%' }
  ]

  const quickActions = [
    {
      title: 'Add Course',
      description: 'Create new algebra course',
      icon: <FiPlus size={20} />,
      color: 'black',
      link: '/create-new-course'
    },
    {
      title: 'Course Library',
      description: 'Browse available content',
      icon: <FiBookOpen size={20} />,
      color: 'black',
      link: '/learning-courses'
    },
    {
      title: 'Manage Users',
      description: 'View and edit student accounts',
      icon: <FiUsers size={20} />,
      color: 'black',
      link: '/setting/manage-users'
    },
    {
      title: 'Generate Report',
      description: 'Export performance data',
      icon: <HiOutlineDocumentReport size={20} />,
      color: 'black',
      link: '/learning?type=REPORTS'
    },
    {
      title: 'System Settings',
      description: 'Configure platform',
      icon: <FiSettings size={20} />,
      color: 'black',
      link: '/setting'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completion':
        return 'completion'
      case 'enrollment':
        return 'enrollment'
      case 'submission':
        return 'submission'
      case 'start':
        return 'start'
      default:
        return 'default'
    }
  }

  return (
    <div className={Styles.analytics}>
      {/* Loading and Error States */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <div>Loading analytics data...</div>
        </div>
      )}
      
      {isError && (
        <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>
          <div>Error loading analytics data</div>
          <div style={{ fontSize: '12px', marginTop: '8px' }}>Check console for details</div>
        </div>
      )}
      
      {isFetching && !isLoading && (
        <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#f0f0f0' }}>
          <div>Refreshing data...</div>
        </div>
      )}
      
      <div className={Styles.metricsGrid}>
        <div className={Styles.metricCard}>
          <div className={Styles.metricHeader}>
            <span className={Styles.metricLabel}>Total Students</span>
            <div className={Styles.metricIcon}>
              <FiUsers size={20} />
            </div>
          </div>
          <div className={Styles.metricValue}>
            {analyticsData?.kpis?.totalStudents}
          </div>
          {/* <div className={Styles.metricChange}>
            <div className={Styles.trendIcon}>
              {analyticsDataStatic.totalStudentsChange > 0 ? (
                <FiTrendingUp size={14} color="var(--primary)" />
              ) : (
                <FiTrendingDown size={14} color="#dc2626" />
              )}
            </div>
            <span className={`${Styles.changeNumber} ${analyticsDataStatic.totalStudentsChange > 0 ? Styles.positive : Styles.negative}`}>
              {analyticsDataStatic.totalStudentsChange > 0 ? '+' : ''}{analyticsDataStatic.totalStudentsChange}%
            </span>
            <span className={Styles.changeText}> from last month</span>
          </div> */}
        </div>

        <div className={Styles.metricCard}>
          <div className={Styles.metricHeader}>
            <span className={Styles.metricLabel}>Active Courses</span>
            <div className={Styles.metricIcon}>
              <FiBookOpen size={20} />
            </div>
          </div>
          <div className={Styles.metricValue}>
            {analyticsData?.kpis?.activeCourses}
          </div>
          {/* <div className={Styles.metricChange}>
            <div className={Styles.trendIcon}>
              {analyticsDataStatic.activeCoursesChange > 0 ? (
                <FiTrendingUp size={14} color="var(--primary)" />
              ) : (
                <FiTrendingDown size={14} color="#dc2626" />
              )}
            </div>
            <span className={`${Styles.changeNumber} ${analyticsDataStatic.activeCoursesChange > 0 ? Styles.positive : Styles.negative}`}>
              {analyticsDataStatic.activeCoursesChange > 0 ? '+' : ''}{analyticsDataStatic.activeCoursesChange}%
            </span>
            <span className={Styles.changeText}> from last month</span>
          </div> */}
        </div>

        <div className={Styles.metricCard}>
          <div className={Styles.metricHeader}>
            <span className={Styles.metricLabel}>Completion Rate</span>
            <div className={Styles.metricIcon}>
              <FiTrendingUp size={20} />
            </div>
          </div>
          <div className={Styles.metricValue}>
            {analyticsData?.kpis?.completionRate ? `${analyticsData.kpis.completionRate}%` : '0%'}
          </div>
          {/* <div className={Styles.metricChange}>
            <div className={Styles.trendIcon}>
              {analyticsDataStatic.completionRateChange > 0 ? (
                <FiTrendingUp size={14} color="var(--primary)" />
              ) : (
                <FiTrendingDown size={14} color="#dc2626" />
              )}
            </div>
            <span className={`${Styles.changeNumber} ${analyticsDataStatic.completionRateChange > 0 ? Styles.positive : Styles.negative}`}>
              {analyticsDataStatic.completionRateChange > 0 ? '+' : ''}{analyticsDataStatic.completionRateChange}%
            </span>
            <span className={Styles.changeText}> from last month</span>
          </div> */}
        </div>

        <div className={Styles.metricCard}>
          <div className={Styles.metricHeader}>
            <span className={Styles.metricLabel}>Avg. Study Time</span>
            <div className={Styles.metricIcon}>
              <FiClock size={20} />
            </div>
          </div>
          <div className={Styles.metricValue}>
            {analyticsData?.kpis?.avgStudyTimeHours ? `${analyticsData.kpis.avgStudyTimeHours}h` : '0'}
          </div>
          {/* <div className={Styles.metricChange}>
            <div className={Styles.trendIcon}>
              {analyticsDataStatic.avgStudyTimeChange > 0 ? (
                <FiTrendingUp size={14} color="var(--primary)" />
              ) : (
                <FiTrendingDown size={14} color="#dc2626" />
              )}
            </div>
            <span className={`${Styles.changeNumber} ${analyticsDataStatic.avgStudyTimeChange > 0 ? Styles.positive : Styles.negative}`}>
              {analyticsDataStatic.avgStudyTimeChange > 0 ? '+' : ''}{analyticsDataStatic.avgStudyTimeChange}%
            </span>
            <span className={Styles.changeText}> from last month</span>
          </div> */}
        </div>
      </div>

      <div className="container-fluid">
        <div className="row mb-4">
          <div className="col-12">
            <div className={Styles.chartCard}>
              <div className={Styles.chartHeader}>
                <h3>Course Performance Overview</h3>
                <p>Student enrollment and completion status by course</p>
              </div>
              <div className={Styles.chartContainer}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getCoursePerformanceFromAPI()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="course"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Bar dataKey="completed" stackId="a" fill="var(--primary)" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="inProgress" stackId="a" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-9 col-sm-7">
            <div className={Styles.chartCard}>
              <div className={Styles.chartHeader}>
                <h3>User Engagement Trends</h3>
                <p>Active and new user registration over time</p>
              </div>
              <div className={Styles.chartContainer}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={getEngagementDataFromAPI()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="activeLearners"
                      stroke="var(--secondary)"
                      strokeWidth={3}
                      dot={{ fill: "var(--secondary)", strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="newUsers"
                      stroke="var(--primary)"
                      strokeWidth={3}
                      dot={{ fill: "var(--primary)", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-5">
            <div className={Styles.chartCard}>
              <div className={Styles.chartHeader}>
                <h3>Progress Distribution</h3>
                <p>Overall student progress across all courses</p>
              </div>
              <div className={Styles.chartContainer}>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={getProgressDataFromAPI()}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      startAngle={90}
                      endAngle={450}
                    >
                      {getProgressDataFromAPI().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className={Styles.pieChartLegend}>
                  <div className={Styles.legendItem}>
                    <span className={Styles.legendDot} style={{ backgroundColor: "var(--primary)" }}></span>
                    <span>Completed ({analyticsData?.globalDistribution?.completed || 0})</span>
                  </div>
                  <div className={Styles.legendItem}>
                    <span className={Styles.legendDot} style={{ backgroundColor: "var(--secondary)" }}></span>
                    <span>In Progress ({analyticsData?.globalDistribution?.inProgress || 0})</span>
                  </div>
                  <div className={Styles.legendItem}>
                    <span className={Styles.legendDot} style={{ backgroundColor: '#E5E7EB' }}></span>
                    <span>Not Started ({analyticsData?.globalDistribution?.notStarted || 0})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="row mb-4">
          <div className="col-md-12">
            <div className={Styles.chartCard}>
              <div className={Styles.chartHeader}>
                <div className={Styles.chartHeaderContent}>
                  <div>
                    <h3>Student Grades Distribution</h3>
                    <p>Individual student performance across assignments</p>
                    <div className={Styles.legend}>
                      {selectedCourse === 'all' && (
                        <>
                          <div className={Styles.legendItem}>
                            <span className={Styles.legendDot} style={{ backgroundColor: "var(--secondary)" }}></span>
                            <span>Algebra I</span>
                          </div>
                          <div className={Styles.legendItem}>
                            <span className={Styles.legendDot} style={{ backgroundColor: "var(--primary)" }}></span>
                            <span>Algebra II</span>
                          </div>
                    
                        </>
                      )}
                      {selectedCourse === 'algebra1' && (
                        <div className={Styles.legendItem}>
                          <span className={Styles.legendDot} style={{ backgroundColor: "var(--secondary)" }}></span>
                          <span>Algebra I</span>
                        </div>
                      )}
                      {selectedCourse === 'algebra2' && (
                        <div className={Styles.legendItem}>
                          <span className={Styles.legendDot} style={{ backgroundColor: "var(--primary)" }}></span>
                          <span>Algebra II</span>
                        </div>
                      )}
                     
                    </div>
                  </div>
                  <div className={Styles.chartControls}>
                    <span className={Styles.avgBadge}>Avg: {courseStats.average.toFixed(1)}%</span>
                    <select
                      className={Styles.courseDropdown}
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                    >
                      <option value="all">All Courses</option>
                      <option value="algebra1">Algebra I</option>
                      <option value="algebra2">Algebra II</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className={Styles.chartContainer}>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart
                    data={scatterData}
                    width={800}
                    height={300}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      type="number"
                      dataKey="x"
                      domain={[0.5, 6.5]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                      ticks={[1, 2, 3, 4, 5, 6]}
                      tickFormatter={(value) => `Assignment ${value}`}
                    />
                    <YAxis
                      type="number"
                      domain={[0, 100]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                      ticks={[0, 25, 50, 75, 100]}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip
                      cursor={{ strokeDasharray: '3 3' }}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                      formatter={(value, name) => [`${value}%`, name]}
                    />
                    {(selectedCourse === 'all' || selectedCourse === 'algebra1') && (
                      <Scatter
                        dataKey="y"
                        data={scatterData.filter(d => d.subject === 'Algebra1')}
                        fill="var(--secondary)"
                      />
                    )}
                    {(selectedCourse === 'all' || selectedCourse === 'algebra2') && (
                      <Scatter
                        dataKey="y"
                        data={scatterData.filter(d => d.subject === 'Algebra2')}
                        fill="var(--primary)"
                      />
                    )}
                
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <div className={Styles.gradesSummary}>
                <div className={Styles.gradeItem}>
                  <div className={Styles.gradeNumber}>{courseStats.aGrades}</div>
                  <div className={Styles.gradeLabel}>A Grades (90%+)</div>
                </div>
                <div className={Styles.gradeItem}>
                  <div className={Styles.gradeNumber}>{courseStats.bGrades}</div>
                  <div className={Styles.gradeLabel}>B Grades (80-89%)</div>
                </div>
                <div className={Styles.gradeItem}>
                  <div className={Styles.gradeNumber}>{courseStats.cGrades}</div>
                  <div className={Styles.gradeLabel}>C Grades (70-79%)</div>
                </div>
                <div className={Styles.gradeItem}>
                  <div className={Styles.gradeNumber}>{courseStats.belowC}</div>
                  <div className={Styles.gradeLabel}>Below 70%</div>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        <div className="row mb-4">
          <div className="col-md-12">
            <div className={Styles.recentActivity}>
              <div className={Styles.sectionHeader}>
                <h3>Recent Activity</h3>
                <p>Latest student actions and course interactions</p>
              </div>
              <div className={Styles.activityList}>
                {analyticsData?.recentActivity?.items?.map((activity, index) => (
                  <div key={index} className={Styles.activityItem}>
                    <div className={Styles.activityAvatar}>
                      {activity.user?.profilePicUrl ? (
                        <img fetchPriority="high" decoding="async"
                          src={activity.user.profilePicUrl} 
                          alt={`${activity.user.firstName} ${activity.user.lastName}`}
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            borderRadius: '50%', 
                            objectFit: 'cover' 
                          }}
                        />
                      ) : (
                        getUserInitials(activity.user?.firstName || '', activity.user?.lastName || '')
                      )}
                    </div>
                    <div className={Styles.activityContent}>
                      <div className={Styles.activityHeader}>
                        <div className={Styles.activityNameStatus}>
                          <strong className={Styles.activityName}>
                            {activity.user?.firstName} {activity.user?.lastName}
                          </strong>
                          <div className={`${Styles.activityStatus} ${Styles[getStatusBadge(activity.type)]}`}>
                            {activity.type}
                          </div>
                        </div>
                        <div className={Styles.activityTime}>{getTimeAgo(activity.at)}</div>
                      </div>
                      <div className={Styles.activityDescription}>
                        {activity.type} {activity.course?.title}
                      </div>
                    </div>
                  </div>
                )) || recentActivity.map((activity, index) => (
                  <div key={index} className={Styles.activityItem}>
                    <div className={Styles.activityAvatar}>
                      {activity.initials}
                    </div>
                    <div className={Styles.activityContent}>
                      <div className={Styles.activityHeader}>
                        <div className={Styles.activityNameStatus}>
                          <strong className={Styles.activityName}>{activity.name}</strong>
                          <div className={`${Styles.activityStatus} ${Styles[getStatusBadge(activity.status)]}`}>
                            {activity.status}
                          </div>
                        </div>
                        <div className={Styles.activityTime}>{activity.time}</div>
                      </div>
                      <div className={Styles.activityDescription}>
                        {activity.action}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className={Styles.topPerformers}>
              <div className={Styles.sectionHeader}>
                <h3>Top Performers</h3>
                <p>Students with highest completion rates and scores</p>
              </div>
              <div className={Styles.performersList}>
                {analyticsData?.topPerformers?.slice(0, 5).map((performer, index) => (
                  <div key={index} className={Styles.performerItem}>
                    <div className={Styles.performerLeft}>
                      <div className={Styles.performerRankIcon}>
                        {(index + 1) === 1 && (
                          <GiTrophyCup className={`${Styles.rankIcon} ${Styles.firstPlace}`} />
                        )}
                        {(index + 1) === 2 && (
                          <GiMedal className={`${Styles.rankIcon} ${Styles.secondPlace}`} />
                        )}
                        {(index + 1) === 3 && (
                          <FiAward className={`${Styles.rankIcon} ${Styles.thirdPlace}`} />
                        )}
                        {(index + 1) > 3 && (
                          <span className={Styles.rankNumber}>#{index + 1}</span>
                        )}
                      </div>
                      <div className={Styles.performerAvatar}>
                        {performer.profilePicUrl ? (
                          <img fetchPriority="high" decoding="async"
                            src={performer.profilePicUrl} 
                            alt={`${performer.firstName} ${performer.lastName}`}
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              borderRadius: '50%', 
                              objectFit: 'cover' 
                            }}
                          />
                        ) : (
                          getUserInitials(performer.firstName || '', performer.lastName || '')
                        )}
                      </div>
                      <div className={Styles.performerInfo}>
                        <div className={Styles.performerName}>
                          {performer.firstName} {performer.lastName}
                        </div>
                        <div className={Styles.performerStats}>
                          {performer.coursesCompleted} courses • {performer.completionRate.toFixed(2)}% completion
                        </div>
                      </div>
                    </div>
                    <div className={`${Styles.performerBadge} ${(index + 1) <= 3 ? Styles.topThree : Styles.otherRank}`}>
                      {performer.completionRate.toFixed(2)}%
                    </div>
                  </div>
                )) || topPerformers.map((performer, index) => (
                  <div key={index} className={Styles.performerItem}>
                    <div className={Styles.performerLeft}>
                      <div className={Styles.performerRankIcon}>
                        {performer.rank === 1 && (
                          <GiTrophyCup className={`${Styles.rankIcon} ${Styles.firstPlace}`} />
                        )}
                        {performer.rank === 2 && (
                          <GiMedal className={`${Styles.rankIcon} ${Styles.secondPlace}`} />
                        )}
                        {performer.rank === 3 && (
                          <FiAward className={`${Styles.rankIcon} ${Styles.thirdPlace}`} />
                        )}
                        {performer.rank > 3 && (
                          <span className={Styles.rankNumber}>#{performer.rank}</span>
                        )}
                      </div>
                      <div className={Styles.performerAvatar}>{performer.initials}</div>
                      <div className={Styles.performerInfo}>
                        <div className={Styles.performerName}>{performer.name}</div>
                        <div className={Styles.performerStats}>
                          {performer.courses} courses • {performer.average}% avg
                        </div>
                      </div>
                    </div>
                    <div className={`${Styles.performerBadge} ${performer.rank <= 3 ? Styles.topThree : Styles.otherRank}`}>{performer.badge}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className={Styles.quickActions}>
              <div className={Styles.sectionHeader}>
                <h3>Quick Actions</h3>
                <p>Common administrative tasks</p>
              </div>
              <div className={Styles.actionsGrid}>
                {quickActions.map((action, index) => (
                  <div
                    key={index} className={Styles.actionCard}
                    onClick={() => navigate(action.link)}
                  >
                    <div className={Styles.actionIcon} style={{ color: action.color }}>
                      {action.icon}
                    </div>
                    <div className={Styles.actionContent}>
                      <div className={Styles.actionTitle}>{action.title}</div>
                      <div className={Styles.actionDescription}>{action.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics