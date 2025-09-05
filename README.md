# LearnSphere Frontend

A modern, responsive React + Tailwind CSS frontend for LearnSphere, an LMS platform powered by a Spring Boot backend.

## 🚀 Features

### Authentication & Profile
- Login/Register pages with role-based access (Student, Instructor, Admin)
- Social login placeholders (Google/GitHub)
- JWT token management with React Context
- Profile page with editable fields, badges, and achievements

### Dashboards
- **Admin Dashboard**: User management, course oversight, platform analytics
- **Instructor Dashboard**: Course creation, student progress tracking, revenue analytics
- **Student Dashboard**: Enrolled courses, progress tracking, recommended content

### Course Management
- Course listing with advanced filtering and search
- Detailed course pages with modules and lessons
- Course creation form with media upload support
- Progress tracking and completion marking

### Quizzing System
- Quiz listing per course
- Interactive quiz attempts with multiple question types (MCQ, True/False, Short Answer)
- Real-time scoring and instant feedback
- Attempt tracking and performance analytics

### Collaboration Features
- Real-time chat with WebSocket integration
- Community forum with threaded discussions
- User presence indicators and online status

### Analytics & Insights
- Interactive charts using Recharts
- Learning progress visualization
- Performance metrics and recommendations
- Study time tracking and patterns

### E-Commerce
- Complete checkout flow with payment integration
- Order summary and billing information
- Multiple payment methods (Card, PayPal placeholders)

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Recharts** - Data visualization
- **Socket.io Client** - Real-time communication
- **Vite** - Build tool and dev server

## 📁 Project Structure

```
learnsphere-frontend/
├── src/
│   ├── api/                    # API client and endpoints
│   │   ├── authApi.js
│   │   ├── courseApi.js
│   │   ├── quizApi.js
│   │   └── userApi.js
│   ├── assets/
│   │   └── styles/
│   │       └── index.css       # Global styles and Tailwind imports
│   ├── components/
│   │   ├── layout/             # Layout components
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── forms/              # Form components
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   ├── course/             # Course-related components
│   │   │   ├── CourseCard.jsx
│   │   │   └── LessonCard.jsx
│   │   ├── quiz/               # Quiz components
│   │   │   └── QuizCard.jsx
│   │   └── common/             # Reusable components
│   │       ├── Loader.jsx
│   │       ├── Toast.jsx
│   │       └── ProgressBar.jsx
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication state management
│   ├── hooks/
│   │   └── useFetch.js         # Custom data fetching hook
│   ├── pages/                  # Page components
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── InstructorDashboard.jsx
│   │   │   └── StudentDashboard.jsx
│   │   ├── Courses/
│   │   │   ├── CourseList.jsx
│   │   │   ├── CourseDetail.jsx
│   │   │   └── CreateCourse.jsx
│   │   ├── Quiz/
│   │   │   ├── QuizList.jsx
│   │   │   └── QuizAttempt.jsx
│   │   ├── Profile/
│   │   │   └── ProfilePage.jsx
│   │   ├── Collaboration/
│   │   │   ├── Chat.jsx
│   │   │   └── Forum.jsx
│   │   ├── Analytics/
│   │   │   └── Analytics.jsx
│   │   └── Checkout/
│   │       └── Checkout.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx       # Route configuration
│   ├── utils/
│   │   └── authHelpers.js      # Authentication utilities
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # Application entry point
├── .env.example                # Environment variables template
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind configuration
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Spring Boot backend running on port 8080

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd learnsphere-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your backend URLs:
   ```env
   VITE_API_BASE_URL=http://localhost:8080
   VITE_WS_BASE_URL=ws://localhost:8080/ws
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🔧 Configuration

### Backend Integration

The frontend is configured to work with a Spring Boot backend. Update the following files to match your backend:

1. **API Base URL**: Update `VITE_API_BASE_URL` in `.env`
2. **WebSocket URL**: Update `VITE_WS_BASE_URL` in `.env`
3. **API Endpoints**: Modify files in `src/api/` to match your backend endpoints

### Tailwind Customization

The design system can be customized in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5',    // Custom primary color
        accent: '#22c55e',     // Custom accent color
      },
      borderRadius: {
        '2xl': '1rem',         // Custom border radius
      },
    },
  },
}
```

## 📱 Features Overview

### Authentication
- Role-based access control (Student, Instructor, Admin)
- JWT token management
- Protected routes
- Social login placeholders

### Course Management
- Browse and search courses
- Course enrollment
- Progress tracking
- Course creation (Instructors)
- Media upload support

### Quizzing
- Multiple question types
- Real-time scoring
- Attempt tracking
- Performance analytics

### Collaboration
- Real-time chat
- Community forum
- User presence

### Analytics
- Learning progress charts
- Performance metrics
- Study time tracking
- Personalized recommendations

## 🎨 Design System

The application uses a consistent design system with:

- **Colors**: Primary (#4f46e5), Accent (#22c55e)
- **Typography**: Inter font family
- **Spacing**: Consistent spacing scale
- **Components**: Reusable UI components
- **Responsive**: Mobile-first design

## 🔒 Security Features

- JWT token authentication
- Protected routes
- Input validation
- XSS protection
- CSRF protection (backend)

## 📊 Performance

- Code splitting with React.lazy
- Optimized bundle size
- Lazy loading of routes
- Image optimization
- Efficient re-renders

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

## 📝 API Integration

The frontend integrates with the following backend endpoints:

- `POST /auth/login` - User authentication
- `POST /auth/register` - User registration
- `GET /courses` - Fetch courses
- `POST /courses` - Create course
- `GET /courses/{id}` - Get course details
- `GET /quizzes/{courseId}` - Fetch quizzes
- `POST /quizzes/{id}/submit` - Submit quiz
- `GET /users/{id}` - Get user profile
- `PUT /users/{id}` - Update user profile

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

Built with ❤️ using React, Tailwind CSS, and modern web technologies.
