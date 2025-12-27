import { useState } from 'react';
import { useStudents } from '../context/StudentContext';

const Attendance = () => {
  const { students, updateStudent } = useStudents();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterClass, setFilterClass] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const classes = [...new Set(students.map(s => s.class))].sort();

  // Filter students
  let filteredStudents = students.filter(student => {
    const matchesClass = !filterClass || student.class === filterClass;
    return matchesClass;
  });

  // Apply status filter after calculating attendance for selected date
  if (filterStatus) {
    filteredStudents = filteredStudents.filter(student => {
      const attendanceRecord = student.attendance?.find(a => a.date === selectedDate);
      if (!attendanceRecord) return filterStatus === 'unmarked';
      return attendanceRecord.status === filterStatus;
    });
  }

  const toggleAttendance = (studentId, currentStatus) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const updatedAttendance = student.attendance ? [...student.attendance] : [];
    const existingIndex = updatedAttendance.findIndex(a => a.date === selectedDate);

    if (existingIndex >= 0) {
      // Update existing record
      updatedAttendance[existingIndex] = {
        date: selectedDate,
        status: currentStatus === 'present' ? 'absent' : 'present'
      };
    } else {
      // Add new record
      updatedAttendance.push({
        date: selectedDate,
        status: 'present'
      });
    }

    updateStudent(studentId, { attendance: updatedAttendance });
  };

  const markAllPresent = () => {
    filteredStudents.forEach(student => {
      const updatedAttendance = student.attendance ? [...student.attendance] : [];
      const existingIndex = updatedAttendance.findIndex(a => a.date === selectedDate);

      if (existingIndex >= 0) {
        updatedAttendance[existingIndex] = { date: selectedDate, status: 'present' };
      } else {
        updatedAttendance.push({ date: selectedDate, status: 'present' });
      }

      updateStudent(student.id, { attendance: updatedAttendance });
    });
  };

  const markAllAbsent = () => {
    filteredStudents.forEach(student => {
      const updatedAttendance = student.attendance ? [...student.attendance] : [];
      const existingIndex = updatedAttendance.findIndex(a => a.date === selectedDate);

      if (existingIndex >= 0) {
        updatedAttendance[existingIndex] = { date: selectedDate, status: 'absent' };
      } else {
        updatedAttendance.push({ date: selectedDate, status: 'absent' });
      }

      updateStudent(student.id, { attendance: updatedAttendance });
    });
  };

  const getAttendanceStats = () => {
    let present = 0, absent = 0, unmarked = 0;

    students.forEach(student => {
      const record = student.attendance?.find(a => a.date === selectedDate);
      if (!record) {
        unmarked++;
      } else if (record.status === 'present') {
        present++;
      } else {
        absent++;
      }
    });

    return { present, absent, unmarked };
  };

  const stats = getAttendanceStats();

  const getStudentAttendanceForDate = (student) => {
    if (!student.attendance) return null;
    return student.attendance.find(a => a.date === selectedDate);
  };

  const calculateOverallAttendance = (student) => {
    if (!student.attendance || student.attendance.length === 0) return 0;
    const present = student.attendance.filter(a => a.status === 'present').length;
    return ((present / student.attendance.length) * 100).toFixed(1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
        <p className="text-gray-600 mt-2">Track and manage student attendance</p>
      </div>

      {/* Date Selection and Stats */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Select Date
            </label>
            <input
              type="date"
              id="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="class-filter" className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Class
            </label>
            <select
              id="class-filter"
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">All Classes</option>
              {classes.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Status
            </label>
            <select
              id="status-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">All Students</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="unmarked">Unmarked</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              onClick={markAllPresent}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
            >
              Mark All Present
            </button>
            <button
              onClick={markAllAbsent}
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-2xl font-bold text-gray-900">{students.length}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Present</p>
            <p className="text-2xl font-bold text-green-600">{stats.present}</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Absent</p>
            <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Unmarked</p>
            <p className="text-2xl font-bold text-yellow-600">{stats.unmarked}</p>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Attendance for {new Date(selectedDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long'
            })}
          </h2>
          <p className="text-gray-600">
            Showing {filteredStudents.length} of {students.length} students
          </p>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Class</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Overall Attendance</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Today's Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => {
                  const attendanceRecord = getStudentAttendanceForDate(student);
                  const status = attendanceRecord?.status;

                  return (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{student.studentId || student.id}</td>
                      <td className="py-3 px-4">{student.name}</td>
                      <td className="py-3 px-4">{student.class}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          calculateOverallAttendance(student) >= 80 
                            ? 'bg-green-100 text-green-800'
                            : calculateOverallAttendance(student) >= 60
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {calculateOverallAttendance(student)}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {status ? (
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            status === 'present'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {status === 'present' ? '✅ Present' : '❌ Absent'}
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            ⚪ Not Marked
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => toggleAttendance(student.id, status)}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            status === 'present'
                              ? 'bg-red-100 text-red-700 hover:bg-red-200'
                              : 'bg-green-100 text-green-700 hover:bg-green-200'
                          }`}
                        >
                          {status === 'present' ? 'Mark Absent' : 'Mark Present'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">📅</span>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {/* Low Attendance Warning */}
      {students.filter(s => parseFloat(calculateOverallAttendance(s)) < 75).length > 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
          <div className="flex items-start">
            <span className="text-3xl mr-4">⚠️</span>
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Low Attendance Alert
              </h3>
              <p className="text-yellow-700 mb-3">
                The following students have attendance below 75%:
              </p>
              <ul className="space-y-1">
                {students
                  .filter(s => parseFloat(calculateOverallAttendance(s)) < 75)
                  .map(student => (
                    <li key={student.id} className="text-yellow-800">
                      • <strong>{student.name}</strong> ({student.class}) - {calculateOverallAttendance(student)}%
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
