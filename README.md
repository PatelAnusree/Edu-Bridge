# EduBridge - MERN Mentorship Platform

A production-ready web application connecting students with verified mentors through intelligent matching, quiz-driven level detection, and real-time collaboration.

## 🌟 Features

### Core Features
- **Smart Mentor Matching**: AI-powered algorithm considering 6 key factors (subject, availability, grade, language, experience, location)
- **Quiz-Driven Assessment**: Determines student knowledge level (Beginner, Intermediate, Advanced)
- **Real-time Messaging**: Socket.io powered chat between students and mentors
- **Session Booking**: Flexible scheduling with calendar integration
- **Progress Tracking**: Detailed analytics and learning insights
- **Gamification**: Daily streaks, badges, certificates, and points system
- **Admin Dashboard**: Mentor approval workflows and platform analytics

### User Roles
1. **Student**: Takes quizzes, gets matched with mentors, books sessions, tracks progress
2. **Mentor**: Applies to platform, undergoes verification, teaches students, receives ratings
3. **Admin**: Manages mentors, quizzes, resources, and reviews analytics

## 🏗️ Architecture

### Frontend (React + Vite)
```
client/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/          # Page components
│   ├── layouts/        # Layout components
│   ├── services/       # API calls
│   ├── hooks/          # Custom hooks
│   ├── context/        # Context API (Auth)
│   ├── utils/          # Utility functions
│   ├── styles/         # CSS modules
│   └── assets/         # Images, fonts
├── index.html
├── vite.config.js
└── package.json
```

### Backend (Node.js + Express)
```
server/
├── controllers/        # Request handlers
├── models/            # Mongoose schemas
├── routes/            # API routes
├── middleware/        # Auth, validation
├── services/          # Business logic
├── utils/             # Helpers, email
├── config/            # Database config
├── validators/        # Input validation
├── server.js          # Entry point
└── package.json
```

## 🗄️ Database Schema

### Collections Created
- **users**: Base user model (students, mentors, admins)
- **students**: Student-specific data
- **mentors**: Mentor profiles and applications
- **quizzes**: Quiz questions and metadata
- **quizResults**: Student quiz attempts
- **sessions**: Mentoring sessions
- **messages**: Chat messages
- **matches**: Student-mentor matches
- **notifications**: In-app and email notifications
- **certificates**: Achievement certificates
- **reviews**: Student reviews of mentors
- **progress**: Learning progress tracking
- **resources**: Study materials

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Installation

#### 1. Clone Repository
```bash
git clone <repository-url>
cd edubridge
```

#### 2. Backend Setup
```bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# Edit .env with your MongoDB URI, JWT secret, email credentials, etc.

# Start development server
npm run dev

# For production
npm start
```

#### 3. Frontend Setup
```bash
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables

**Backend (.env)**
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/edubridge
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SENDER_EMAIL=noreply@edubridge.com
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**
```
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=EduBridge
```

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/verify-email` - Verify email
- `GET /api/auth/me` - Get current user (protected)

### Students
- `POST /api/students/register` - Complete student registration
- `GET /api/students/profile` - Get student profile
- `PUT /api/students/profile` - Update student profile
- `GET /api/students/dashboard` - Get dashboard data

### Mentors
- `POST /api/mentors/register` - Submit mentor application
- `GET /api/mentors/profile` - Get mentor profile
- `PUT /api/mentors/profile` - Update mentor profile
- `GET /api/mentors/dashboard` - Get mentor dashboard

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:quizId` - Get specific quiz
- `POST /api/quizzes/:quizId/submit` - Submit quiz answers
- `GET /api/quizzes/results/:quizId` - Get quiz results

### Sessions
- `POST /api/sessions/book` - Book a session
- `GET /api/sessions/my-sessions` - Get user's sessions
- `POST /api/sessions/:sessionId/cancel` - Cancel session
- `POST /api/sessions/:sessionId/reschedule` - Reschedule session

### Matching
- `GET /api/matching/mentors` - Get matched mentors (student)
- `GET /api/matching/details/:matchId` - Get match details

### Messages
- `POST /api/messages/send` - Send message
- `GET /api/messages/conversation/:userId` - Get conversation
- `POST /api/messages/:messageId/read` - Mark message as read

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/applications` - Get mentor applications
- `POST /api/admin/approve-mentor/:mentorId` - Approve mentor
- `POST /api/admin/reject-mentor/:mentorId` - Reject mentor
- `GET /api/admin/dashboard` - Get admin dashboard

## 🔐 Authentication Flow

1. User registers with email and password
2. Password is hashed using bcryptjs
3. JWT token is generated on login
4. Token is stored in localStorage (client)
5. Token is sent in Authorization header for protected routes
6. Server verifies JWT and authorizes based on role

## 🎯 Mentor Matching Algorithm

```javascript
matchScore = (
  (subjectMatch * 0.30) +
  (availabilityOverlap * 0.25) +
  (gradeMatch * 0.15) +
  (languageMatch * 0.10) +
  (experienceLevel * 0.15) +
  (locationPreference * 0.05)
)
```

Mentors are categorized as:
- **Top Match**: Score > 85
- **Good Match**: Score 70-84
- **Alternative Match**: Score < 70

## 🎨 Design System

### Color Palette
- **Primary**: #4F46E5 (Indigo)
- **Secondary**: #06B6D4 (Cyan)
- **Accent**: #F59E0B (Amber)
- **Success**: #10B981 (Green)
- **Error**: #EF4444 (Red)
- **Background**: #F8FAFC (Light)
- **Text**: #1F2937 (Dark)

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## 📦 Dependencies

### Frontend
- react, react-dom
- react-router-dom (routing)
- axios (HTTP client)
- react-hook-form (form handling)
- react-icons (icons)
- recharts (charts)
- socket.io-client (real-time)

### Backend
- express (framework)
- mongoose (MongoDB)
- bcryptjs (password hashing)
- jsonwebtoken (auth)
- nodemailer (email)
- multer (file uploads)
- cloudinary (image storage)
- socket.io (real-time)
- express-validator (validation)
- helmet (security)
- cors (cross-origin)

## 🛠️ Development

### Running Both Servers
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

The frontend will be available at `http://localhost:3000`
The backend will be available at `http://localhost:5000`

### Code Structure Best Practices
- Components are functional with hooks
- Reusable components in `components/common`
- Page-specific components in `pages`
- All API calls through axios instance in AuthContext
- CSS variables for theming
- Mobile-first responsive design

## 📝 Adding New Features

### Adding a New Page
1. Create component in `src/pages`
2. Create corresponding route in `App.jsx`
3. Add styles to `src/styles`
4. Create API service methods if needed

### Adding a New API Route
1. Create controller in `controllers/`
2. Create route in `routes/`
3. Import and use in `server.js`
4. Document in API section

### Adding a New Component
1. Create functional component in `components/`
2. Add TypeScript/JSDoc comments
3. Create separate CSS file in `styles/`
4. Export and use in pages/layouts

## 🧪 Testing

```bash
# Frontend
cd client
npm test

# Backend
cd server
npm test
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual)
- [JWT.io](https://jwt.io)
- [Socket.io Documentation](https://socket.io/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🆘 Support

For issues and questions:
- Create an GitHub issue
- Email: support@edubridge.com
- Check documentation at /docs

## 🎓 Learning Outcomes

After completing this project, you will have learned:
- Full-stack MERN development
- JWT authentication and authorization
- MongoDB schema design
- Socket.io real-time communication
- Responsive CSS design
- REST API development
- Complex form handling
- State management with Context API
- Error handling and validation
- Security best practices

---

**Made with ❤️ by the EduBridge Team**
