const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

/* ===============================
   1. Connect to MongoDB
================================ */

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/courseDB')
  .then(() => console.log("Database Connected"))
  .catch(err => console.log(err));


/* ===============================
   2. Define Schemas
================================ */

const courseSchema = new mongoose.Schema({
  title: String,
  code: String,
  instructor: String,
  credits: Number,
  capacity: { type: Number, default: 60 },
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  role: { type: String, default: 'student' }, // student or admin
  enrolled: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }]
});

const Course = mongoose.model('Course', courseSchema);
const User = mongoose.model('User', userSchema);


/* ===============================
   3. API Routes
================================ */

/* Test route */
app.get('/', (req, res) => {
  res.send("Course Registration API Running");
});

/* READ: Get all courses */
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


/* CREATE: Register for course */
app.post('/api/register', async (req, res) => {

  const { userId, courseId } = req.body;

  try {

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    if (course.students.includes(userId)) {
      return res.status(400).json({ error: "Already enrolled in this course" });
    }

    if (course.students.length >= course.capacity) {
      return res.status(400).json({ error: "Course is full" });
    }

    await Course.findByIdAndUpdate(
      courseId,
      { $addToSet: { students: userId } }
    );

    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { enrolled: courseId } }
    );

    res.json({ message: "Registration Successful" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


/* DELETE: Withdraw from course */
app.post('/api/withdraw', async (req, res) => {

  const { userId, courseId } = req.body;

  try {

    await Course.findByIdAndUpdate(
      courseId,
      { $pull: { students: userId } }
    );

    await User.findByIdAndUpdate(
      userId,
      { $pull: { enrolled: courseId } }
    );

    res.json({ message: "Withdraw Successful" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


/* ===============================
   4. Start Server
================================ */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});