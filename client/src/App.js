import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, UserCheck, Trash2 } from 'lucide-react';

function App() {
  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  // Mock User for demo purposes
  const userId = "654321exampleID"; 

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await axios.get('http://localhost:5000/api/courses');
    setCourses(res.data);
  };

  const register = async (courseId) => {
    try {
      const response = await axios.post('http://localhost:5000/api/register', { userId, courseId });
      alert(response.data.message);
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.error || "Registration failed");
      fetchCourses();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <nav className="flex justify-between items-center mb-12 bg-white p-6 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
          <BookOpen /> CoursePortal
        </h1>
        <div className="text-slate-600 font-medium">Apoorva Saxena (MITS)</div>
      </nav>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => {
          const availableSeats = course.capacity - (course.students?.length || 0);
          const isFull = availableSeats <= 0;
          
          return (
            <div key={course._id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded uppercase">
                  {course.code}
                </span>
                <span className="text-slate-400 text-sm">{course.credits} Credits</span>
              </div>
              <h3 className="text-xl font-bold mt-3 text-slate-800">{course.title}</h3>
              <p className="text-slate-500 text-sm mt-1">Instructor: {course.instructor}</p>
              
              <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-600 font-semibold">Enrollment</p>
                <p className="text-sm text-slate-700 mt-1">
                  {course.students?.length || 0} / {course.capacity} enrolled
                </p>
                <div className="w-full bg-slate-300 rounded-full h-2 mt-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${((course.students?.length || 0) / course.capacity) * 100}%` }}
                  ></div>
                </div>
                {availableSeats > 0 && (
                  <p className="text-xs text-green-600 font-medium mt-2">
                    {availableSeats} seat{availableSeats > 1 ? 's' : ''} available
                  </p>
                )}
              </div>
              
              <button 
                onClick={() => register(course._id)}
                disabled={isFull}
                className={`w-full mt-6 py-3 font-semibold rounded-lg flex justify-center items-center gap-2 transition ${
                  isFull 
                    ? 'bg-slate-300 text-slate-600 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                <UserCheck size={18} /> {isFull ? 'Course Full' : 'Enroll Now'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
