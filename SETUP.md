# EduBridge - Complete Setup Guide

## Prerequisites Installation

### 1. Install Node.js
- Download from https://nodejs.org
- Choose LTS version (v18+)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### 2. Setup MongoDB

#### Option A: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Generate connection string
5. Add your connection string to `.env` file

#### Option B: Local MongoDB
1. Download from https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Start MongoDB service
4. Connection string: `mongodb://localhost:27017/edubridge`

### 3. Cloudinary Setup (for image uploads)
1. Go to https://cloudinary.com
2. Create free account
3. Get API credentials from dashboard
4. Add to `.env`:
   - CLOUDINARY_NAME
   - CLOUDINARY_API_KEY
   - CLOUDINARY_API_SECRET

### 4. Email Configuration
- Use Gmail with App Password (recommended for development)
- Enable 2FA on Gmail
- Generate App Password: https://myaccount.google.com/apppasswords
- Add to `.env`:
  - SMTP_USER (your Gmail)
  - SMTP_PASS (App Password)

## Step-by-Step Setup

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# Edit .env with your values

# Start development server
npm run dev

# Server should run on http://localhost:5000
```

### Frontend Setup

```bash
# Navigate to client directory (new terminal)
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev

# Frontend should run on http://localhost:3000
```

## Verify Installation

### Backend
- Navigate to http://localhost:5000
- Should see connection error (no frontend) - that's okay
- Check terminal for "EduBridge server running on port 5000"

### Frontend
- Navigate to http://localhost:3000
- Should see EduBridge landing page
- Navbar should be visible with all sections

### API Testing
- Use Postman or Thunder Client
- Test endpoints at http://localhost:5000/api/auth/login

## Common Issues & Solutions

### Issue: MongoDB Connection Failed
```
Solution: 
1. Check MongoDB URI in .env
2. Ensure MongoDB service is running
3. Check firewall/network access
4. Verify username/password if using Atlas
```

### Issue: Port 5000 Already in Use
```
Solution:
1. Change PORT in .env
2. Or kill the process: 
   - Windows: taskkill /PID <process_id> /F
   - Mac/Linux: kill -9 <process_id>
```

### Issue: npm install fails
```
Solution:
1. Clear cache: npm cache clean --force
2. Delete node_modules and package-lock.json
3. Run npm install again
4. Try using yarn instead
```

### Issue: CORS Errors
```
Solution:
1. Ensure FRONTEND_URL in backend .env matches frontend URL
2. Check VITE_API_BASE_URL in frontend .env
3. Verify Express CORS configuration
```

## Development Workflow

### Making a Change

1. **Backend Change**:
   - Edit file in `server/`
   - Restart server (nodemon auto-restarts)
   - Test API with Postman

2. **Frontend Change**:
   - Edit file in `client/src/`
   - Changes auto-reload in browser
   - Check browser console for errors

### Testing Features

1. **Registration**:
   - Go to http://localhost:3000/register/student
   - Fill form and submit
   - Check MongoDB for new user

2. **Login**:
   - Go to http://localhost:3000/login
   - Use registered credentials
   - Should redirect to dashboard

3. **API Endpoints**:
   - Use Postman/Thunder Client
   - GET /api/auth/me (with token)
   - POST /api/auth/login

## Production Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables on platform
2. Ensure MongoDB is accessible
3. Deploy using Git or CLI

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy dist/ folder
3. Set VITE_API_BASE_URL to production API URL

## Next Steps

1. Complete student registration flow (6 steps)
2. Complete mentor registration flow (11 steps)
3. Implement quiz system with scoring
4. Build mentor matching algorithm
5. Create session booking system
6. Implement real-time messaging with Socket.io
7. Build student dashboard with widgets
8. Build mentor dashboard with analytics
9. Create admin dashboard
10. Add payment integration

## Resources

- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Guide](https://expressjs.com)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [JWT Guide](https://jwt.io)
- [Socket.io Documentation](https://socket.io/docs)

## Support

- Check error messages in console
- Read the README.md for overview
- Review API endpoints documentation
- Check GitHub issues/discussions
- Contact: support@edubridge.com

---

**Happy Coding! 🚀**
