# JobHub - Job Search Platform

A modern, responsive job search platform built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

### 🏠 Home Page (Job Search)
- **Advanced Search**: Search jobs by keyword and location
- **Job Cards**: Display job listings with company name, title, location, salary, and posting date
- **Responsive Grid**: Adaptive layout that works on all devices
- **Loading States**: Elegant skeleton loaders while fetching data
- **Real-time Filtering**: Instant search results as you type

### 📄 Job Detail Page
- **Comprehensive Job Information**: 
  - Full job description
  - Requirements and qualifications
  - Responsibilities
  - Salary range
  - Job type and location
- **Apply Button**: Direct link to application
- **Related Jobs**: Discover similar opportunities from the same company or category
- **Breadcrumb Navigation**: Easy navigation back to search results
- **Sticky Sidebar**: Quick access to apply button and job details

### 📊 Dashboard Page
- **Interactive Analytics Charts**:
  - Jobs by Company (Bar Chart)
  - Jobs by Location (Bar Chart)
  - Jobs by Type (Pie Chart)
  - Jobs by Category (Bar Chart)
- **Advanced Filters**:
  - Time Range (Last Week, Last Month, Last Year, All Time)
  - Filter by Company
  - Filter by Role Type
- **Statistics Cards**: Quick overview of total jobs, companies, locations, and categories
- **Export Functionality**: Download filtered job data as CSV
- **Real-time Updates**: Charts update instantly based on filter selections

### 🎨 UI Enhancements
- **Loading Skeletons**: Smooth loading experience with animated placeholders
- **Dark Mode Support**: Automatic theme switching based on system preferences
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, professional design with smooth transitions
- **Export to CSV**: Download job listings for offline analysis
- **Accessible Navigation**: Clear navigation with active state indicators

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Forms**: React Hook Form
- **HTTP Client**: Axios

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
```bash
npm run dev
   ```

3. **Open in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
jobwebsite/
├── app/
│   ├── page.tsx              # Home page with job search
│   ├── jobs/[id]/page.tsx    # Job detail page
│   ├── dashboard/page.tsx    # Analytics dashboard
│   ├── layout.tsx            # Root layout with navigation
│   └── globals.css           # Global styles
├── components/
│   ├── JobCard.tsx           # Job card component
│   ├── JobCardSkeleton.tsx   # Loading skeleton
│   ├── SearchBar.tsx         # Search input component
│   └── Navigation.tsx        # Navigation bar
├── lib/
│   └── mockData.ts           # Mock job data and utilities
└── types/
    └── job.ts                # TypeScript interfaces
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features in Detail

### Search Functionality
- Search by job title, keywords, or company name
- Filter by location (city, state, or remote)
- Real-time search results with debouncing
- URL-based search state for shareable links

### Analytics Dashboard
- Visual representation of job market data
- Interactive charts with hover tooltips
- Customizable time ranges
- Export filtered data to CSV format
- Responsive chart layouts

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (< 768px), tablet (768px - 1024px), desktop (> 1024px)
- Touch-friendly interfaces
- Optimized images and assets

## Future Enhancements

- [ ] Real API integration
- [ ] User authentication
- [ ] Save favorite jobs
- [ ] Job application tracking
- [ ] Email notifications
- [ ] Advanced filters (salary range, experience level)
- [ ] Company profiles
- [ ] User reviews and ratings

## License

This project is for demonstration purposes.
