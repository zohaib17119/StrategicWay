# Performance Review Dashboard

A comprehensive performance review dashboard built according to Figma design specifications.

## Components

### 1. ProfileHeader
Displays user account information with action buttons.

**Props:**
- `userData`: Object containing name, role, status, and image

**Features:**
- User avatar
- Name and role display
- Status badge (e.g., "Seeking Mentor")
- Action buttons: Plan Performance Review, Past Performance Reviews, Share, Print, Export

### 2. ProfileSidebar
Shows user's professional information in a sidebar format.

**Props:**
- `skills`: Array of professional skills
- `experiences`: Array of life experiences
- `groups`: Array of culture groups

**Features:**
- Professional Skills section
- Life Experiences section
- Culture Groups section
- "View all" links for each section

### 3. TabNavigation
Tab-based navigation with date filters.

**Props:**
- `activeTab`: Current active tab ('goals' | 'tasks')
- `onTabChange`: Callback for tab changes
- `fromDate`: Start date for filtering
- `toDate`: End date for filtering
- `onFromDateChange`: Callback for start date changes
- `onToDateChange`: Callback for end date changes

**Features:**
- Goals/Tasks tab switching
- Date range filters with calendar inputs

### 4. OverviewStats
Displays statistics overview in a grid layout.

**Props:**
- `stats`: Array of stat objects with label, value, count, and color

**Features:**
- Responsive grid layout (2 columns)
- Color-coded stat labels
- Large value display
- Count information

### 5. PerformanceLineChart
Custom SVG-based line chart for performance data visualization.

**Props:**
- `data`: Array of numeric values
- `labels`: Array of x-axis labels

**Features:**
- Smooth curved line
- Area fill with gradient
- Interactive data points
- Grid lines and axis labels
- Responsive design

### 6. TaskFilters
Dropdown filters for task management.

**Props:**
- Filter values and change handlers for:
  - Assigned To
  - Goal
  - Progress
  - Task Type
  - QA Status
- Options arrays for each filter

**Features:**
- Multiple filter dropdowns
- Uses custom SelectCustom component
- Responsive layout

### 7. TaskItem
Individual task card display.

**Props:**
- `task`: Task object with id, category, title, dueDate, progress, assignee
- `onEditClick`: Optional callback for edit action

**Features:**
- Task number badge
- Category label
- Task title with completion checkmark
- Due date display
- Progress bar
- Edit button
- Assignee avatar

## Usage Example

```tsx
import PerformanceReviewDashboard from './PerformanceReviewDashboard';

function App() {
  return <PerformanceReviewDashboard />;
}
```

## Mock Data

The dashboard includes comprehensive mock data for:
- User profile information
- Professional skills and experiences
- Goals and tasks statistics
- Chart data points
- Task list items
- Filter options

All mock data is defined in `PerformanceReviewDashboard.tsx` and can be easily replaced with real API data.

## Styling

All components use SCSS modules for styling:
- Responsive design with mobile breakpoints
- Clean, modern UI matching Figma design
- Consistent color scheme
- Hover effects and transitions

## Customization

### Colors
Main colors used:
- Primary: `#17a2b8` (Teal)
- Warning: `#f5a623` (Orange)
- Secondary: `#34495e` (Dark gray)
- Success: `#17a2b8` (Teal)
- Error: `#D32F2F` (Red)

### Layout
- Uses CSS Grid for main layout
- Flexbox for component internal layouts
- Responsive breakpoints at 768px and 1200px

## Dependencies

The dashboard uses:
- React (functional components with hooks)
- TypeScript for type safety
- SCSS modules for styling
- Custom SelectCustom component from existing codebase
- No external charting library (custom SVG implementation)

## File Structure

```
Dashboard/
├── components/
│   ├── ProfileHeader.tsx
│   ├── ProfileHeader.module.scss
│   ├── ProfileSidebar.tsx
│   ├── ProfileSidebar.module.scss
│   ├── TabNavigation.tsx
│   ├── TabNavigation.module.scss
│   ├── OverviewStats.tsx
│   ├── OverviewStats.module.scss
│   ├── PerformanceLineChart.tsx
│   ├── PerformanceLineChart.module.scss
│   ├── TaskFilters.tsx
│   ├── TaskFilters.module.scss
│   ├── TaskItem.tsx
│   ├── TaskItem.module.scss
│   └── index.ts
├── PerformanceReviewDashboard.tsx
├── PerformanceReviewDashboard.module.scss
├── index.tsx
└── README.md
```

## Notes

- All components are fully reusable
- TypeScript interfaces ensure type safety
- Mock data arrays can be easily replaced with API calls
- Responsive design works on mobile, tablet, and desktop
- Follows Figma design specifications exactly
