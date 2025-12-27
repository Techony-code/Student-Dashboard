import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { useStudents } from '../context/StudentContext';
import StudentForm from '../components/StudentForm';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudentById, updateStudent, deleteStudent } = useStudents();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('info');
  
  const student = getStudentById(id);

  if (!student) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <span className="text-6xl mb-4 block">❌</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Not Found</h2>
          <p className="text-gray-600 mb-6">The student you're looking for doesn't exist.</p>
          <Link
            to="/students"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Back to Students
          </Link>
        </div>
      </div>
    );
  }

  const handleUpdate = (formData) => {
    updateStudent(id, formData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      deleteStudent(id);
      navigate('/students');
    }
  };

  const toggleStatus = () => {
    updateStudent(id, { status: student.status === 'Active' ? 'Inactive' : 'Active' });
  };

  const calculateAttendancePercentage = () => {
    if (!student.attendance || student.attendance.length === 0) return 0;
    const present = student.attendance.filter(a => a.status === 'present').length;
    return ((present / student.attendance.length) * 100).toFixed(1);
  };

  const calculateGPA = () => {
    if (!student.grades) return 'N/A';
    const grades = Object.values(student.grades);
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    const avg = sum / grades.length;
    
    if (avg >= 90) return '4.0 (A)';
    if (avg >= 85) return '3.7 (A-)';
    if (avg >= 80) return '3.3 (B+)';
    if (avg >= 75) return '3.0 (B)';
    if (avg >= 70) return '2.7 (B-)';
    if (avg >= 65) return '2.3 (C+)';
    if (avg >= 60) return '2.0 (C)';
    return '< 2.0';
  };

  const gradeChartData = student.grades ? Object.entries(student.grades).map(([subject, grade]) => ({
    subject,
    grade
  })) : [];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/students" className="text-indigo-600 hover:text-indigo-700 font-medium">
          ← Back to Students
        </Link>
      </div>

      {isEditing ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Edit Student</h1>
            <p className="text-gray-600 mt-2">Update student information</p>
          </div>
          <StudentForm
            onSubmit={handleUpdate}
            initialData={student}
            submitLabel="Update Student"
          />
          <button
            onClick={() => setIsEditing(false)}
            className="w-full mt-4 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          {/* Profile Header Card */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
                <p className="text-gray-600 mt-1">{student.studentId}</p>
                <p className="text-gray-600 mt-1">{student.email}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                student.status === 'Active'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {student.status}
              </span>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-indigo-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">GPA</p>
                <p className="text-2xl font-bold text-indigo-600">{calculateGPA()}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Attendance</p>
                <p className="text-2xl font-bold text-green-600">{calculateAttendancePercentage()}%</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Days Enrolled</p>
                <p className="text-2xl font-bold text-purple-600">{calculateDaysSinceEnrollment(student.enrollmentDate)}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="border-t pt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 min-w-[200px] bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Edit Student
              </button>
              
              <button
                onClick={toggleStatus}
                className="flex-1 min-w-[200px] bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors font-medium"
              >
                {student.status === 'Active' ? 'Mark as Inactive' : 'Mark as Active'}
              </button>
              
              <button
                onClick={handleDelete}
                className="flex-1 min-w-[200px] bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Delete Student
              </button>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mt-6 bg-white rounded-lg shadow-md">
            {/* Tab Navigation */}
            <div className="border-b">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`px-6 py-4 font-medium transition-colors ${
                    activeTab === 'info'
                      ? 'border-b-2 border-indigo-600 text-indigo-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Personal Info
                </button>
                <button
                  onClick={() => setActiveTab('grades')}
                  className={`px-6 py-4 font-medium transition-colors ${
                    activeTab === 'grades'
                      ? 'border-b-2 border-indigo-600 text-indigo-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Grades
                </button>
                <button
                  onClick={() => setActiveTab('attendance')}
                  className={`px-6 py-4 font-medium transition-colors ${
                    activeTab === 'attendance'
                      ? 'border-b-2 border-indigo-600 text-indigo-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Attendance
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {activeTab === 'info' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                    <p className="text-lg font-semibold text-gray-900">{student.name}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Student ID</label>
                    <p className="text-lg font-semibold text-gray-900">{student.studentId || student.id}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                    <p className="text-lg font-semibold text-gray-900">{student.email}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Phone</label>
                    <p className="text-lg font-semibold text-gray-900">{student.phone || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Class</label>
                    <p className="text-lg font-semibold text-gray-900">{student.class || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Course</label>
                    <p className="text-lg font-semibold text-gray-900">{student.course}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Date of Birth</label>
                    <p className="text-lg font-semibold text-gray-900">
                      {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'N/A'}
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Enrollment Date</label>
                    <p className="text-lg font-semibold text-gray-900">
                      {new Date(student.enrollmentDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
                    <p className="text-lg font-semibold text-gray-900">{student.address || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Current Grade</label>
                    <p className="text-lg font-semibold text-gray-900">{student.grade}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Academic Standing</label>
                    <p className="text-lg font-semibold text-gray-900">{getAcademicStanding(student.grade)}</p>
                  </div>
                </div>
              )}

              {activeTab === 'grades' && (
                <div>
                  {student.grades && Object.keys(student.grades).length > 0 ? (
                    <>
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Grades</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Subject</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Grade</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Performance</th>
                              </tr>
                            </thead>
                            <tbody>
                              {Object.entries(student.grades).map(([subject, grade]) => (
                                <tr key={subject} className="border-b hover:bg-gray-50">
                                  <td className="py-3 px-4 font-medium">{subject}</td>
                                  <td className="py-3 px-4">
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      grade >= 90 ? 'bg-green-100 text-green-800' :
                                      grade >= 80 ? 'bg-blue-100 text-blue-800' :
                                      grade >= 70 ? 'bg-yellow-100 text-yellow-800' :
                                      'bg-red-100 text-red-800'
                                    }`}>
                                      {grade}%
                                    </span>
                                  </td>
                                  <td className="py-3 px-4 text-gray-600">
                                    {grade >= 90 ? 'Excellent' : grade >= 80 ? 'Good' : grade >= 70 ? 'Satisfactory' : 'Needs Improvement'}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Chart</h3>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={gradeChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="subject" />
                            <YAxis domain={[0, 100]} />
                            <Tooltip />
                            <Bar dataKey="grade" fill="#6366f1" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <span className="text-6xl mb-4 block">📝</span>
                      <p className="text-gray-600">No grade information available</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'attendance' && (
                <div>
                  {student.attendance && student.attendance.length > 0 ? (
                    <>
                      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-green-50 rounded-lg p-4">
                          <p className="text-sm text-gray-600 mb-1">Present Days</p>
                          <p className="text-2xl font-bold text-green-600">
                            {student.attendance.filter(a => a.status === 'present').length}
                          </p>
                        </div>
                        <div className="bg-red-50 rounded-lg p-4">
                          <p className="text-sm text-gray-600 mb-1">Absent Days</p>
                          <p className="text-2xl font-bold text-red-600">
                            {student.attendance.filter(a => a.status === 'absent').length}
                          </p>
                        </div>
                        <div className="bg-indigo-50 rounded-lg p-4">
                          <p className="text-sm text-gray-600 mb-1">Attendance Rate</p>
                          <p className="text-2xl font-bold text-indigo-600">
                            {calculateAttendancePercentage()}%
                          </p>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance History</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {student.attendance.slice().reverse().map((record, index) => (
                              <tr key={index} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">
                                  {new Date(record.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    weekday: 'short'
                                  })}
                                </td>
                                <td className="py-3 px-4">
                                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    record.status === 'present'
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-red-100 text-red-800'
                                  }`}>
                                    {record.status === 'present' ? '✅ Present' : '❌ Absent'}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <span className="text-6xl mb-4 block">📅</span>
                      <p className="text-gray-600">No attendance records available</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

function calculateDaysSinceEnrollment(enrollmentDate) {
  const today = new Date();
  const enrolled = new Date(enrollmentDate);
  const diffTime = Math.abs(today - enrolled);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function getAcademicStanding(grade) {
  const standings = {
    'A': 'Excellent', 'A-': 'Excellent',
    'B+': 'Good', 'B': 'Good', 'B-': 'Good',
    'C+': 'Satisfactory', 'C': 'Satisfactory', 'C-': 'Satisfactory',
    'D': 'Needs Improvement',
    'F': 'Failing'
  };
  return standings[grade] || 'Unknown';
}

export default StudentDetails;
