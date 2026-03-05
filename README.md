# Course Registration System - Complete Setup Guide

This is a professional full-stack Course Registration system built with:
- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React + Tailwind CSS + Lucide Icons
- **Database**: MongoDB

## Project Structure

```
project/
├── server/
│   ├── package.json
│   ├── server.js
│   ├── .env
│   └── .gitignore
└── client/
    ├── package.json
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    ├── postcss.config.js
    └── .gitignore
```

## Prerequisites

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download Community Edition](https://www.mongodb.com/try/download/community)

## Step 1: Setup Backend Server

Open Terminal 1 and navigate to the server folder:

```bash
cd server
npm install
```

The dependencies installed:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-origin requests
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `dotenv` - Environment variables

### Start MongoDB

Before running the server, ensure MongoDB is running:

**Windows (if using MongoDB as a service):**
```powershell
# MongoDB should auto-start, or use:
net start MongoDB
```

**Via MongoDB CLI:**
```bash
mongod
```

### Run the Backend Server

```bash
npm start
```

You should see: `Server running on port 5000`

## Step 2: Setup Frontend (React)

**Important**: First install the dependencies before initializing React. The files are already created.

Open Terminal 2 and navigate to the client folder:

```bash
cd client
npm install
```

The dependencies installed:
- `react` & `react-dom` - UI framework
- `axios` - HTTP requests
- `lucide-react` - Beautiful icons
- `tailwindcss` - CSS utility framework

### Run the Frontend

```bash
npm start
```

The React app will open at `http://localhost:3000` automatically.

## Step 3: Add Sample Data to MongoDB

Use **MongoDB Compass** (GUI) or **MongoDB Shell** to add sample courses:

### Option A: MongoDB Compass (Easiest)

1. Download and open [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017/`
3. Create a new database: `courseDB`
4. Create a new collection: `courses`
5. Insert sample documents:

```json
{
  "title": "Introduction to Web Development",
  "code": "WEB101",
  "instructor": "Dr. Alan Turing",
  "credits": 3,
  "students": []
}
```

```json
{
  "title": "Data Structures and Algorithms",
  "code": "DSA201",
  "instructor": "Prof. Donald Knuth",
  "credits": 4,
  "students": []
}
```

```json
{
  "title": "Database Design",
  "code": "DB301",
  "instructor": "Dr. Edgar Codd",
  "credits": 3,
  "students": []
}
```

### Option B: MongoDB Shell

```bash
use courseDB
db.courses.insertMany([
  {
    "title": "Introduction to Web Development",
    "code": "WEB101",
    "instructor": "Dr. Alan Turing",
    "credits": 3,
    "students": []
  },
  {
    "title": "Data Structures and Algorithms",
    "code": "DSA201",
    "instructor": "Prof. Donald Knuth",
    "credits": 4,
    "students": []
  },
  {
    "title": "Database Design",
    "code": "DB301",
    "instructor": "Dr. Edgar Codd",
    "credits": 3,
    "students": []
  }
])
```

## Architecture & Design Patterns

### Clean Architecture Principles

This system follows Clean Architecture to make it scalable for remote roles:

1. **Separation of Concerns**
   - Backend API handles business logic
   - Frontend manages UI state
   - Database stores persistence

2. **API-First Design**
   - RESTful endpoints (`/api/courses`, `/api/register`, `/api/withdraw`)
   - Clear request/response contracts
   - CORS enabled for frontend communication

3. **Data Models**
   - **Course Schema**: Tracks courses and enrolled students
   - **User Schema**: Tracks users and their enrollments
   - Many-to-many relationship via MongoDB ObjectId references

### API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `GET` | `/api/courses` | Fetch all available courses |
| `POST` | `/api/register` | Register student for a course |
| `POST` | `/api/withdraw` | Remove student from a course |

### Frontend Architecture

- **State Management**: React `useState` & `useEffect` hooks
- **HTTP Client**: Axios for backend communication
- **UI Components**: Tailwind CSS for responsive design
- **Icons**: Lucide React for professional icons

## Running the System

### Terminal 1 - Backend
```bash
cd server
npm start
```

### Terminal 2 - Frontend
```bash
cd client
npm start
```

### Terminal 3 - MongoDB (if needed)
```bash
mongod
```

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. You should see all courses displayed as cards
3. Click **Enroll Now** on any course
4. You'll see an alert confirming registration
5. The course will be added to the student's enrollment list

## Customization Tips

### Update Student Name in Frontend
Edit [client/src/App.js](client/src/App.js#L11) - change the `userId` and update the navbar text:

```javascript
const userId = "your-actual-user-id"; // Update this to a real MongoDB User ID
```

### Add More API Endpoints

Add to [server/server.js](server/server.js):

```javascript
// Get user's enrolled courses
app.get('/api/user/:userId/courses', async (req, res) => {
  const user = await User.findById(req.params.userId).populate('enrolled');
  res.json(user.enrolled);
});
```

### Style Customization

Tailwind classes in [client/src/App.js](client/src/App.js) control the UI. Modify colors, spacing, and layout.

## Troubleshooting

### Backend won't start
- Ensure MongoDB is running: `mongod`
- Check port 5000 is not in use: `netstat -ano | findstr :5000`

### Frontend shows "Cannot GET /api/courses"
- Backend must be running on port 5000
- Check CORS is enabled in backend

### Styled Components Not Appearing
- Run `npm install` in client folder to ensure Tailwind is installed
- Restart the development server

### MongoDB Connection Error
- Verify MongoDB is running
- Check connection string in `.env`

## Next Steps for Production

1. **Add Authentication**: Implement JWT for user login
2. **Add Validation**: Use libraries like `joi` or `yup`
3. **Error Handling**: Implement try-catch and proper error responses
4. **Testing**: Add unit tests with Jest and integration tests
5. **Deployment**: Deploy backend to Heroku/Railway, frontend to Vercel

## Skills Demonstrated

✅ Full-stack development (MERN stack)  
✅ RESTful API design  
✅ Database schema modeling  
✅ State management in React  
✅ Responsive UI design  
✅ Clean Architecture patterns  
✅ Environment configuration  
✅ Error handling & validation  

---

**Good luck with your remote job preparation!** 🚀
