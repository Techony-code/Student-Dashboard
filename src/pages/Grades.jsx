import { useState } from 'react';
import { useStudents } from '../context/StudentContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Grades = () => {
  const { students, updateStudent } = useStudents();
  const [filterClass, setFilterClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [editingStudent, setEditingStudent] = useState(null);
  const [editGrades, setEditGrades] = useState({});

  const classes = [...new Set(students.map(s => s.class))].sort();
  
  // Get all unique subjects
  const allSubjects = students.reduce((subjects, student) => {
    if (student.grades) {
      Object.keys(student.grades).forEach(subject => {
        if (!subjects.includes(subject)) {
          subjects.push(subject);
        }
      });
    }
    return subjects;
  }, []).sort();

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesClass = !filterClass || student.class === filterClass;
    return matchesClass;
  });

  const calculateAverageGrade = (student) => {
    if (!student.grades) return 0;
    const grades = Object.values(student.grades);
    return (grades.reduce((sum, g) => sum + g, 0) / grades.length).toFixed(1);
  };

  const calculateGPA = (avgGrade) => {
    if (avgGrade >= 90) return '4.0';
    if (avgGrade >= 85) return '3.7';
    if (avgGrade >= 80) return '3.3';
    if (avgGrade >= 75) return '3.0';
    if (avgGrade >= 70) return '2.7';
    if (avgGrade >= 65) return '2.3';
    if (avgGrade >= 60) return '2.0';
    return '< 2.0';
  };

  const getPerformanceLevel = (grade) => {
    if (grade >= 90) return { text: 'Excellent', color: 'bg-green-100 text-green-800' };
    if (grade >= 80) return { text: 'Good', color: 'bg-blue-100 text-blue-800' };
    if (grade >= 70) return { text: 'Satisfactory', color: 'bg-yellow-100 text-yellow-800' };
    return { text: 'Needs Improvement', color: 'bg-red-100 text-red-800' };
  };

  const startEdit = (student) => {
    setEditingStudent(student.id);
    setEditGrades(student.grades || {});
  };

  const saveGrades = (studentId) => {
    updateStudent(studentId, { grades: editGrades });
    setEditingStudent(null);
    setEditGrades({});
  };

  const cancelEdit = () => {
    setEditingStudent(null);
    setEditGrades({});
  };

  const updateGrade = (subject, value) => {
    const numValue = Math.max(0, Math.min(100, parseInt(value) || 0));
    setEditGrades({ ...editGrades, [subject]: numValue });
  };

  // Chart data for subject-wise average
  const subjectAverages = allSubjects.map(subject => {
    const studentsWithSubject = filteredStudents.filter(s => s.grades && s.grades[subject]);
    const avg = studentsWithSubject.length > 0
      ? studentsWithSubject.reduce((sum, s) => sum + s.grades[subject], 0) / studentsWithSubject.length
      : 0;
    return {
      subject,
      average: Math.round(avg)
    };
  });

  // Top performers
  const topPerformers = [...filteredStudents]
    .filter(s => s.grades && Object.keys(s.grades).length > 0)
    .sort((a, b) => calculateAverageGrade(b) - calculateAverageGrade(a))
    .slice(0, 5);

  // Students needing help
  const needsHelp = filteredStudents.filter(s => {
    const avg = calculateAverageGrade(s);
    return avg > 0 && avg < 70;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Grades Management</h1>
        <p className="text-gray-600 mt-2">Manage and track student academic performance</p>
      </div>

      {/* Filters and Stats */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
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
            <label htmlFor="subject-filter" className="block text-sm font-medium text-gray-700 mb-2">
              View Subject
            </label>
            <select
              id="subject-filter"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="all">All Subjects</option>
              {allSubjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-indigo-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-2xl font-bold text-indigo-600">{filteredStudents.length}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Top Performers</p>
            <p className="text-2xl font-bold text-green-600">
              {filteredStudents.filter(s => calculateAverageGrade(s) >= 90).length}
            </p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Average Performers</p>
            <p className="text-2xl font-bold text-yellow-600">
              {filteredStudents.filter(s => {
                const avg = calculateAverageGrade(s);
                return avg >= 70 && avg < 90;
              }).length}
            </p>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Needs Support</p>
            <p className="text-2xl font-bold text-red-600">{needsHelp.length}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Averages Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Subject-wise Average Grades</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectAverages}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" angle={-45} textAnchor="end" height={100} />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="average" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Top 5 Performers</h2>
          {topPerformers.length > 0 ? (
            <div className="space-y-3">
              {topPerformers.map((student, index) => (
                <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3 ${
                      index === 0 ? 'bg-yellow-400 text-yellow-900' :
                      index === 1 ? 'bg-gray-300 text-gray-800' :
                      index === 2 ? 'bg-orange-300 text-orange-900' :
                      'bg-blue-100 text-blue-900'
                    }`}>
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.class}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-indigo-600">{calculateAverageGrade(student)}%</p>
                    <p className="text-xs text-gray-600">GPA: {calculateGPA(calculateAverageGrade(student))}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No graded students yet</p>
          )}
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Student Grades</h2>
          <p className="text-gray-600">Showing {filteredStudents.length} students</p>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Class</th>
                  {selectedSubject === 'all' ? (
                    <>
                      {allSubjects.map(subject => (
                        <th key={subject} className="text-center py-3 px-4 font-semibold text-gray-700">
                          {subject}
                        </th>
                      ))}
                      <th className="text-center py-3 px-4 font-semibold text-gray-700">Average</th>
                    </>
                  ) : (
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">{selectedSubject}</th>
                  )}
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">GPA</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => {
                  const isEditing = editingStudent === student.id;
                  const avgGrade = calculateAverageGrade(student);
                  const performance = getPerformanceLevel(avgGrade);

                  return (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-semibold">{student.name}</p>
                          <p className="text-sm text-gray-600">{student.studentId}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">{student.class}</td>
                      
                      {selectedSubject === 'all' ? (
                        <>
                          {allSubjects.map(subject => (
                            <td key={subject} className="py-3 px-4 text-center">
                              {isEditing ? (
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={editGrades[subject] || ''}
                                  onChange={(e) => updateGrade(subject, e.target.value)}
                                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                                />
                              ) : (
                                student.grades && student.grades[subject] !== undefined ? (
                                  <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
                                    getPerformanceLevel(student.grades[subject]).color
                                  }`}>
                                    {student.grades[subject]}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )
                              )}
                            </td>
                          ))}
                          <td className="py-3 px-4 text-center">
                            {avgGrade > 0 ? (
                              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${performance.color}`}>
                                {avgGrade}%
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                        </>
                      ) : (
                        <td className="py-3 px-4 text-center">
                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={editGrades[selectedSubject] || ''}
                              onChange={(e) => updateGrade(selectedSubject, e.target.value)}
                              className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                            />
                          ) : (
                            student.grades && student.grades[selectedSubject] !== undefined ? (
                              <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
                                getPerformanceLevel(student.grades[selectedSubject]).color
                              }`}>
                                {student.grades[selectedSubject]}
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )
                          )}
                        </td>
                      )}
                      
                      <td className="py-3 px-4 text-center">
                        {avgGrade > 0 ? (
                          <span className="font-semibold text-indigo-600">
                            {calculateGPA(avgGrade)}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      
                      <td className="py-3 px-4 text-center">
                        {isEditing ? (
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => saveGrades(student.id)}
                              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEdit(student)}
                            className="px-4 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
                          >
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">📝</span>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {/* Students Needing Support */}
      {needsHelp.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
          <div className="flex items-start">
            <span className="text-3xl mr-4">⚠️</span>
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                Students Needing Academic Support
              </h3>
              <p className="text-red-700 mb-3">
                The following students have an average grade below 70%:
              </p>
              <ul className="space-y-1">
                {needsHelp.map(student => (
                  <li key={student.id} className="text-red-800">
                    • <strong>{student.name}</strong> ({student.class}) - Average: {calculateAverageGrade(student)}%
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

export default Grades;
