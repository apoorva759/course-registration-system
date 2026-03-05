# Course Registration System - Quick Start

## 🚀 Quick Setup (< 5 minutes)

### Prerequisites
- ✅ Node.js installed ([download](https://nodejs.org/))
- ✅ MongoDB running ([download](https://www.mongodb.com/try/download/community))

### Terminal 1 - Start Backend
```bash
cd server
npm install
npm start
```
Expected output: `Server running on port 5000`

### Terminal 2 - Start Frontend
```bash
cd client
npm install
npm start
```
Browser opens automatically to `http://localhost:3000`

### Terminal 3 - Add Sample Data
Use **MongoDB Compass** (recommended) or MongoDB Shell:

In MongoDB Compass:
1. Connect to `mongodb://localhost:27017/`
2. Create database `courseDB`, collection `courses`
3. Insert documents from `sample-data.js`

OR use MongoDB Shell:
```bash
mongod  # In a separate terminal if not already running
# Then: mongosh < sample-data.js
```

## ✨ What You Get

- ✅ Full-stack MERN course registration system
- ✅ React component with Tailwind styling
- ✅ Express REST API with MongoDB
- ✅ Clean Architecture patterns
- ✅ Production-ready structure
- ✅ Responsive UI design

## 🔧 Customization

### Update Student Name
Edit `client/src/App.js` line 11:
```javascript
const userId = "your-real-user-id";
```

And navbar line 30:
```javascript
<div className="text-slate-600 font-medium">Your Name (School)</div>
```

### Add More Courses
Use MongoDB Compass to add documents to `courses` collection

## 📚 Project Structure
```
server/           - Express backend + MongoDB schemas
client/           - React frontend with Tailwind
.gitignore files  - Version control setup
sample-data.js    - Course seed data
README.md         - Complete guide
QUICK-START.md    - This file
```

## 🎯 Learning Outcomes

This demonstrates:
- MERN stack competency
- RESTful API design
- Database modeling
- React state management
- Clean code architecture
- UI/UX best practices

## ⚡ Common Issues

| Issue | Solution |
|-------|----------|
| Backend won't start | Check MongoDB is running: `mongod` |
| No courses showing | Add sample data via MongoDB Compass |
| CORS error | Ensure backend is on port 5000 |
| Styles not working | Run `npm install` in client folder |

## 📖 Full Documentation
See [README.md](README.md) for comprehensive guide

Good luck! 🎓
