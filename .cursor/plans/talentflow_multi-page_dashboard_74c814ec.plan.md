---
name: TalentFlow Multi-Page Dashboard
overview: Design and implement a complete multi-page dashboard for TalentFlow, a recruitment management platform, with navigation, multiple pages (Jobs, Analytics, Candidates, Overview), and mock data to demonstrate a realistic CRM dashboard experience.
todos: []
---

# TalentFlow Multi-Page Dashboard Implementation Plan

## Summary

Build a complete multi-page dashboard application for **TalentFlow** - a recruitment and talent acquisition management platform. The dashboard will include a shared navigation layout and four main pages: Overview (home), Jobs, Analytics, and Candidates. All pages will display realistic mock data to demonstrate a fully functional CRM dashboard experience.

**Company Profile:**

- **Name**: TalentFlow
- **Specialization**: Recruitment and talent acquisition management platform
- **Purpose**: Helps companies manage their hiring pipeline, track job postings, analyze recruitment metrics, and manage candidates throughout the hiring process

## Assumptions

1. **Mock Data**: All data will be generated client-side using mock data generators - no actual database integration required for this demo
2. **Navigation**: Shared navigation component will be implemented in a dashboard layout wrapper
3. **Styling**: Using Mantine UI components already configured in the project
4. **Routing**: Using Next.js App Router (already configured)
5. **Authentication**: Clerk authentication is already set up and will protect all dashboard routes
6. **No Backend**: All data operations are simulated with client-side mock data
7. **Responsive Design**: Dashboard should be responsive but optimized for desktop/tablet views
8. **Theme**: Will use existing Mantine dark theme configuration

## File-Level Plan

### 1. Dashboard Layout Component

**File**: `src/components/dashboard/DashboardLayout.tsx`

- Create a shared layout component with:
  - Sidebar navigation with links to all dashboard pages
  - Header with company branding ("TalentFlow") and user button
  - Main content area wrapper
  - Responsive design (collapsible sidebar on mobile)

### 2. Mock Data Utilities

**File**: `src/lib/mock-data.ts`

- Create mock data generators for:
  - Jobs: job postings with title, department, status, applicants count, date posted
  - Candidates: candidate profiles with name, position applied, status, stage, date applied
  - Analytics: metrics data (total jobs, active candidates, interview rate, time-to-hire, etc.)
  - Overview stats: summary cards data

### 3. Dashboard Overview Page (Home)

**File**: `src/app/dashboard/page.tsx`

- Replace existing simple dashboard with:
  - Welcome message with user's name
  - Key metric cards (Total Jobs, Active Candidates, Interviews Scheduled, Open Positions)
  - Recent activity feed
  - Quick actions section
  - Upcoming interviews widget

### 4. Jobs Page

**File**: `src/app/dashboard/jobs/page.tsx`

- Display:
  - Page header with "Create Job" button
  - Filter/search bar (by status, department)
  - Jobs table/list with columns: Title, Department, Status, Applicants, Posted Date, Actions
  - Status badges (Open, Closed, Draft)
  - Pagination or infinite scroll

### 5. Analytics Page

**File**: `src/app/dashboard/analytics/page.tsx`

- Display:
  - Page header with date range selector
  - Key metrics overview cards
  - Charts/graphs (using Mantine charts or simple visualizations):
    - Applications over time (line chart)
    - Applications by department (bar chart)
    - Hiring funnel (funnel visualization)
    - Time-to-hire trends
  - Data tables for detailed breakdowns

### 6. Candidates Page

**File**: `src/app/dashboard/candidates/page.tsx`

- Display:
  - Page header with "Add Candidate" button
  - Filter/search functionality
  - Candidates table/list with columns: Name, Position, Stage, Status, Applied Date, Actions
  - Stage indicators (Applied, Screening, Interview, Offer, Hired, Rejected)
  - Candidate detail cards or expandable rows

### 7. Dashboard Layout Wrapper

**File**: `src/app/dashboard/layout.tsx`

- Create a layout file that wraps all dashboard pages with `DashboardLayout` component
- Ensures consistent navigation across all dashboard routes

### 8. Type Definitions

**File**: `src/types/dashboard.ts`

- Define TypeScript interfaces for:
  - Job
  - Candidate
  - Analytics metrics
  - Overview stats

### 9. Navigation Component

**File**: `src/components/dashboard/Navigation.tsx`

- Sidebar navigation component with:
  - Logo/branding
  - Navigation links (Overview, Jobs, Analytics, Candidates)
  - Active route highlighting
  - Icons for each navigation item (using Mantine icons or simple text)

### 10. Update Root Layout Metadata

**File**: `src/app/layout.tsx`

- Update metadata title and description to reflect TalentFlow branding

### 11. Update Landing Page

**File**: `src/app/page.tsx`

- Update welcome text and branding to mention TalentFlow

## Implementation Details

### Navigation Structure

```
/dashboard (Overview)
/dashboard/jobs
/dashboard/analytics
/dashboard/candidates
```

### Mock Data Structure Examples

**Job**:

```typescript
{
  id: string;
  title: string;
  department: string;
  status: 'open' | 'closed' | 'draft';
  applicantsCount: number;
  postedDate: Date;
  location: string;
}
```

**Candidate**:

```typescript
{
  id: string;
  name: string;
  email: string;
  position: string;
  stage: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  appliedDate: Date;
  resumeUrl?: string;
}
```

### UI Components to Use

- Mantine `AppShell` for layout structure
- Mantine `NavLink` for navigation
- Mantine `Card`, `Paper` for content containers
- Mantine `Table` for data tables
- Mantine `Badge` for status indicators
- Mantine `Group`, `Stack` for layout
- Mantine `Button` for actions
- Mantine `Text`, `Title` for typography

## Acceptance Criteria

1. **Navigation**

   - [ ] Sidebar navigation is visible on all dashboard pages
   - [ ] Active page is highlighted in navigation
   - [ ] Navigation links correctly route to respective pages
   - [ ] Navigation is responsive (collapsible on mobile)

2. **Overview Page**

   - [ ] Displays welcome message with user's name
   - [ ] Shows 4+ key metric cards with mock data
   - [ ] Displays recent activity feed
   - [ ] Shows upcoming interviews or quick actions

3. **Jobs Page**

   - [ ] Lists 10+ mock job postings
   - [ ] Shows job details: title, department, status, applicants count, date
   - [ ] Status badges are color-coded (green=open, gray=closed, yellow=draft)
   - [ ] Has "Create Job" button (can be non-functional)
   - [ ] Includes search/filter UI (can be non-functional)

4. **Analytics Page**

   - [ ] Displays key metrics overview cards
   - [ ] Shows at least 2-3 data visualizations (charts/graphs)
   - [ ] Includes data tables with breakdowns
   - [ ] All data is realistic mock data

5. **Candidates Page**

   - [ ] Lists 10+ mock candidates
   - [ ] Shows candidate details: name, position, stage, status, date
   - [ ] Stage indicators are visually distinct
   - [ ] Has "Add Candidate" button (can be non-functional)
   - [ ] Includes search/filter UI (can be non-functional)

6. **General Requirements**

   - [ ] All pages use consistent styling and layout
   - [ ] All mock data is generated programmatically (not hardcoded)
   - [ ] Pages are responsive and work on different screen sizes
   - [ ] All dashboard routes are protected by authentication (already configured)
   - [ ] No console errors or warnings
   - [ ] TypeScript types are properly defined
   - [ ] Code follows existing project patterns and conventions

7. **Branding**

   - [ ] "TalentFlow" branding appears in navigation/header
   - [ ] Landing page mentions TalentFlow
   - [ ] Metadata reflects TalentFlow branding