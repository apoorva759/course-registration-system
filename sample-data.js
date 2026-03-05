// Sample data script to populate MongoDB with courses
// Run this in MongoDB Compass or MongoDB Shell

// Use or create the courseDB database
use courseDB

// Insert sample courses
db.courses.insertMany([
  {
    "title": "Introduction to Web Development",
    "code": "WEB101",
    "instructor": "Dr. Alan Turing",
    "credits": 3,
    "capacity": 50,
    "students": []
  },
  {
    "title": "Data Structures and Algorithms",
    "code": "DSA201",
    "instructor": "Prof. Donald Knuth",
    "credits": 4,
    "capacity": 45,
    "students": []
  },
  {
    "title": "Database Design",
    "code": "DB301",
    "instructor": "Dr. Edgar Codd",
    "credits": 3,
    "capacity": 40,
    "students": []
  },
  {
    "title": "Advanced JavaScript",
    "code": "JS401",
    "instructor": "Brendan Eich",
    "credits": 4,
    "capacity": 50,
    "students": []
  },
  {
    "title": "React Mastery",
    "code": "REACT501",
    "instructor": "Dan Abramov",
    "credits": 3,
    "capacity": 35,
    "students": []
  },
  {
    "title": "Cloud Computing Fundamentals",
    "code": "CLOUD201",
    "instructor": "Dr. Werner Vogels",
    "credits": 4,
    "capacity": 60,
    "students": []
  }
])

// Verify insertion
db.courses.find()

// Create a sample user (optional)
db.users.insertOne({
  "name": "John Doe Student",
  "email": "john.doe@university.edu",
  "role": "student",
  "enrolled": []
})
