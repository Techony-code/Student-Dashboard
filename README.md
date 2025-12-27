# 🎓 Student Management Dashboard

A comprehensive, responsive web application built with React and Tailwind CSS for managing student records efficiently. Perfect for school administrators, teachers, and educational institutions.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-38bdf8)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff)

## ✨ Features

### 📊 Dashboard Overview
- Real-time statistics (total students, active/inactive, average GPA, attendance rate)
- Interactive charts (Pie, Bar, Line) using Recharts
- Recent students list
- Quick action shortcuts
- Responsive grid layout

### 👥 Student Management
- **List View**: Paginated table with student cards
- **Advanced Filtering**:
  - Search by name, email, or student ID
  - Filter by course, class, and status
  - Sort by name, grade, or enrollment date
- **Student Profile** with tabs:
  - Personal Information (name, ID, contact, class, DOB, address)
  - Grades (subject-wise with performance charts)
  - Attendance history with percentage calculation
- **CRUD Operations**:
  - Add new students with comprehensive form
  - Edit student information
  - Delete students with confirmation
  - Toggle student status (Active/Inactive)

### 📅 Attendance Management
- Date-based attendance tracking
- Mark individual or all students (Present/Absent)
- Filter by class and status
- Real-time statistics (Present, Absent, Unmarked)
- Overall attendance percentage per student
- Low attendance alerts (<75%)
- Color-coded status indicators

### 📝 Grades Management
- Subject-wise grade entry and editing
- Inline editing with validation (0-100 range)
- Automatic GPA calculation
- Performance level indicators:
  - Excellent (90+)
  - Good (80-89)
  - Satisfactory (70-79)
  - Needs Improvement (<70)
- Subject-wise average charts
- Top 5 performers leaderboard
- Students needing support alerts (<70% average)
- Filter by class and subject

### 🎨 UI/UX Features
- Fully responsive design (mobile, tablet, desktop)
- Clean and modern Tailwind CSS styling
- Smooth transitions and hover effects
- Status badges with color coding
- Empty states with friendly messages
- Loading states (ready for API integration)
- Accessible color contrast
- Intuitive navigation sidebar
- Mobile-friendly hamburger menu

## 🚀 Tech Stack

- **Frontend Framework**: React 19.2.0
- **Styling**: Tailwind CSS 3.4.19
- **Routing**: React Router DOM 7.11.0
- **Charts**: Recharts 2.x
- **Icons**: Lucide React
- **Build Tool**: Vite 7.2.4
- **State Management**: React Context API
- **Data Persistence**: localStorage

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**:
```bash
git clone <your-repo-url>
cd student-management-dashboard
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser**:
```
http://localhost:5173
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Layout.jsx           # Main layout with sidebar
│   ├── StudentCard.jsx      # Student card component
│   └── StudentForm.jsx      # Add/Edit student form
├── context/
│   └── StudentContext.jsx   # Global state management
├── pages/
│   ├── Dashboard.jsx        # Dashboard with charts
│   ├── Students.jsx         # Student list with filters
│   ├── StudentDetails.jsx   # Student profile with tabs
│   ├── AddStudent.jsx       # Add student page
│   ├── Attendance.jsx       # Attendance management
│   └── Grades.jsx           # Grades management
├── App.jsx                  # Main app component
├── main.jsx                 # App entry point
└── index.css                # Global styles
```

## 💾 Data Model

### Student Object
```javascript
{
  id: string,
  studentId: string,        // Format: STU-001
  name: string,
  email: string,
  phone: string,
  class: string,            // e.g., "10-A"
  course: string,
  enrollmentDate: string,   // ISO date
  dateOfBirth: string,      // ISO date
  address: string,
  grade: string,            // Letter grade
  status: string,           // Active/Inactive/Graduated
  grades: {
    [subject]: number       // 0-100
  },
  attendance: [
    {
      date: string,         // ISO date
      status: string        // present/absent
    }
  ]
}
```

## 🎯 Key Features Implemented

### ✅ Complete Dashboard
- [x] Summary statistics cards
- [x] Pie chart for student status
- [x] Bar chart for grade distribution
- [x] Line chart for attendance trends
- [x] Recent students table
- [x] Quick action links

### ✅ Student Management
- [x] List view with cards
- [x] Advanced search and filters
- [x] Multi-level sorting
- [x] Detailed student profile
- [x] Tabbed interface (Info, Grades, Attendance)
- [x] Full CRUD operations
- [x] Form validation

### ✅ Attendance System
- [x] Date picker for attendance selection
- [x] Individual student marking
- [x] Bulk operations (mark all)
- [x] Filter by class and status
- [x] Attendance statistics
- [x] Low attendance alerts
- [x] Overall percentage calculation

### ✅ Grades System
- [x] Subject-wise grade management
- [x] Inline editing
- [x] GPA calculation
- [x] Performance analytics
- [x] Top performers list
- [x] Subject averages chart
- [x] Support alerts for low performers

### ✅ Additional Features
- [x] Responsive design
- [x] localStorage persistence
- [x] Status badges
- [x] Empty states
- [x] Color-coded indicators
- [x] Mobile-friendly navigation

## 🎨 Color Scheme

- **Primary**: Indigo (#6366f1)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Danger**: Red (#ef4444)
- **Info**: Blue (#3b82f6)
- **Gray**: Neutral tones for backgrounds

## 🔄 State Management

The application uses React Context API for global state management:
- `StudentContext` - Manages all student data
- Functions: `addStudent`, `updateStudent`, `deleteStudent`, `getStudentById`
- Data persists in localStorage

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Role-based access control
- [ ] Export data (PDF, Excel)
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Print student reports
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Batch operations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ using React and Tailwind CSS

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Recharts for beautiful chart components
- Vite for the blazing fast build tool
