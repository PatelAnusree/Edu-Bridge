# EduBridge - Developer Quick Reference

## 🔧 Common Commands

### Backend Commands
```bash
# Install dependencies
npm install

# Start development server (auto-reload)
npm run dev

# Start production server
npm start

# Run tests (when added)
npm test

# Check for linting issues
npm run lint

# Format code (when prettier added)
npm run format
```

### Frontend Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests (when added)
npm test

# Lint code
npm run lint
```

---

## 🏗️ Project Structure at a Glance

```
edubridge/
├── Frontend (React + Vite)
│   ├── Components → Reusable UI pieces
│   ├── Pages → Full page components
│   ├── Styles → CSS files with variables
│   ├── Context → Global state (Auth)
│   ├── Hooks → Custom React hooks
│   └── Services → API calls
│
└── Backend (Node + Express)
    ├── Models → Mongoose schemas
    ├── Controllers → Business logic
    ├── Routes → API endpoints
    ├── Middleware → Auth, validation
    ├── Services → Complex operations
    └── Utils → Helper functions
```

---

## 🔐 Authentication Pattern

### How Auth Works in This Project

1. **Login/Register**
   ```javascript
   // Frontend
   const { login } = useAuth();
   await login(email, password);
   
   // Backend
   POST /api/auth/login
   → User lookup → Password comparison → JWT generation
   ```

2. **Protected Routes**
   ```javascript
   // Frontend
   <ProtectedRoute allowedRoles={['student']}>
     <StudentDashboard />
   </ProtectedRoute>
   
   // Backend
   router.get('/profile', authenticate, authorize('student'), controller);
   ```

3. **Token Storage**
   ```javascript
   // Stored in localStorage
   localStorage.setItem('token', token);
   
   // Sent in headers
   headers: { Authorization: 'Bearer <token>' }
   ```

---

## 📝 Adding a New Feature

### Example: Adding a New API Endpoint

#### Step 1: Create Controller
```javascript
// server/controllers/newController.js
export const getNewData = async (req, res) => {
  try {
    // Your logic here
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

#### Step 2: Create Route
```javascript
// server/routes/newRoutes.js
import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getNewData } from '../controllers/newController.js';

const router = express.Router();
router.get('/data', authenticate, getNewData);
export default router;
```

#### Step 3: Add to Server
```javascript
// server/server.js
import newRoutes from './routes/newRoutes.js';
app.use('/api/new', newRoutes);
```

#### Step 4: Create Frontend Component
```javascript
// client/src/components/NewComponent.jsx
import { useAuth } from '../hooks/useAuth';

export default function NewComponent() {
  const { apiClient } = useAuth();
  
  const fetchData = async () => {
    const { data } = await apiClient.get('/new/data');
    // Use data
  };
  
  return <div>Component</div>;
}
```

---

## 🎨 Styling Guidelines

### Using CSS Variables
```css
/* Global variables in global.css */
:root {
  --primary: #4F46E5;
  --spacing-lg: 1.5rem;
  --radius-lg: 0.75rem;
  --transition-base: 0.3s ease;
}

/* Using them */
.button {
  background: var(--primary);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  transition: all var(--transition-base);
}
```

### Responsive Design
```css
/* Mobile first */
.container {
  padding: var(--spacing-lg);
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    max-width: 750px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
  }
}
```

---

## 🔄 Common Patterns

### Fetching Data
```javascript
// Frontend
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const { apiClient } = useAuth();

useEffect(() => {
  const fetch = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/api/endpoint');
      setData(response.data.items);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  fetch();
}, []);
```

### Form Handling
```javascript
const [formData, setFormData] = useState({});
const [error, setError] = useState('');

const handleChange = (e) => {
  setFormData(prev => ({
    ...prev,
    [e.target.name]: e.target.value
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await apiClient.post('/api/endpoint', formData);
  } catch (err) {
    setError(err.response?.data?.message || 'Error');
  }
};
```

### Protected Component
```javascript
// Only renders if user has correct role
import { useAuth } from '../hooks/useAuth';

export function StudentOnly() {
  const { user } = useAuth();
  
  if (user?.role !== 'student') return null;
  
  return <div>Student Content</div>;
}
```

---

## 🐛 Debugging Tips

### Backend Debugging
```javascript
// Add logs
console.log('Debug info:', variable);

// Use MongoDB shell
mongo
use edubridge
db.users.find()

// Check environment variables
console.log(process.env.MONGODB_URI);

// Use debugger
node inspect server.js
```

### Frontend Debugging
```javascript
// Browser DevTools
console.log(data);
debugger; // Pauses execution

// Network tab: Check API calls
// Application tab: Check localStorage tokens
// React DevTools: Check component state

// Error boundaries
<ErrorBoundary>
  <Component />
</ErrorBoundary>
```

---

## 📊 Database Operations

### Mongoose Query Examples
```javascript
// Find all
const users = await User.find();

// Find one
const user = await User.findById(id);

// Create
const newUser = new User(data);
await newUser.save();

// Update
await User.findByIdAndUpdate(id, data);

// Delete
await User.findByIdAndDelete(id);

// Populate relations
const student = await Student.findById(id).populate('userId');

// Filter with conditions
const mentors = await Mentor.find({
  applicationStatus: 'Approved',
  sessionPreference: 'Online'
});
```

---

## 🔑 Environment Variables Checklist

### Backend (.env)
- [ ] MONGODB_URI
- [ ] JWT_SECRET
- [ ] JWT_EXPIRE
- [ ] SMTP credentials
- [ ] Cloudinary credentials
- [ ] FRONTEND_URL
- [ ] NODE_ENV

### Frontend (.env)
- [ ] VITE_API_BASE_URL
- [ ] VITE_APP_NAME

---

## ✅ Code Review Checklist

Before committing code:
- [ ] Tests pass
- [ ] No console errors
- [ ] No hardcoded values (use .env)
- [ ] Error handling implemented
- [ ] Comments for complex logic
- [ ] Mobile responsive
- [ ] Follows project naming conventions
- [ ] No unused imports
- [ ] Proper file placement

---

## 🚀 Deployment Checklist

### Before Deploying
- [ ] All tests pass
- [ ] Lint errors resolved
- [ ] Environment variables set
- [ ] Database backups exist
- [ ] HTTPS enabled
- [ ] CORS configured correctly
- [ ] Rate limiting active
- [ ] Logging configured

---

## 📚 Useful Resources

### Documentation
- React: https://react.dev
- Express: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Vite: https://vitejs.dev
- Socket.io: https://socket.io/docs

### Tools
- Postman: API testing
- MongoDB Compass: Database GUI
- VS Code: Code editor
- DevTools: Browser debugging

---

## 🎯 Performance Tips

### Frontend
- Use React.memo for expensive components
- Implement code splitting
- Optimize images
- Use CSS Grid for layouts
- Minimize re-renders

### Backend
- Add database indexes
- Implement caching
- Use pagination for lists
- Optimize queries
- Use compression middleware

---

## 🔒 Security Reminders

### Always
- ✅ Hash passwords (bcryptjs)
- ✅ Validate input
- ✅ Use HTTPS
- ✅ Sanitize output
- ✅ Check authorization
- ✅ Use environment variables
- ✅ Log security events

### Never
- ❌ Commit .env files
- ❌ Log sensitive data
- ❌ Trust user input
- ❌ Use weak passwords
- ❌ Disable CORS unnecessarily
- ❌ Store secrets in code

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>
```

### MongoDB Connection Failed
```bash
# Check connection string in .env
# Verify MongoDB is running
# Check firewall settings
# Verify credentials
```

### CORS Errors
```bash
# Check FRONTEND_URL in backend .env
# Check VITE_API_BASE_URL in frontend .env
# Verify Express CORS configuration
```

### Import Errors
```bash
# Ensure file extensions (.js, .jsx)
# Check file path spelling
# Verify file exists
# Use absolute imports if needed
```

---

## 💡 Best Practices

1. **Keep components small and focused**
2. **Use meaningful variable names**
3. **Write comments for "why", not "what"**
4. **DRY - Don't Repeat Yourself**
5. **One responsibility per file**
6. **Use constants for magic numbers**
7. **Test edge cases**
8. **Document complex logic**

---

## 🎓 Learning Path

### Beginner
1. Understand folder structure
2. Read existing code
3. Make small modifications
4. Add simple features

### Intermediate
1. Add new components
2. Create new API endpoints
3. Implement new features
4. Add error handling

### Advanced
1. Optimize performance
2. Add testing
3. Implement caching
4. Scale architecture

---

**Last Updated**: 2026-06-22
**For Questions**: See README.md or SETUP.md
