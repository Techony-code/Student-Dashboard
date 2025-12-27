import { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext();

export const useStudents = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used within StudentProvider');
  }
  return context;
};

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        name: 'John Doe',
        studentId: 'STU-001',
        email: 'john@example.com',
        phone: '+1-234-567-8901',
        class: '10-A',
        course: 'Computer Science',
        enrollmentDate: '2024-01-15',
        dateOfBirth: '2008-05-12',
        address: '123 Main St, City, State',
        grade: 'A',
        status: 'Active',
        grades: {
          'Mathematics': 95,
          'Physics': 88,
          'Computer Science': 92,
          'English': 85,
          'Chemistry': 90
        },
        attendance: [
          { date: '2024-12-20', status: 'present' },
          { date: '2024-12-21', status: 'present' },
          { date: '2024-12-22', status: 'present' },
          { date: '2024-12-23', status: 'absent' },
          { date: '2024-12-24', status: 'present' }
        ]
      },
      {
        id: '2',
        name: 'Jane Smith',
        studentId: 'STU-002',
        email: 'jane@example.com',
        phone: '+1-234-567-8902',
        class: '10-B',
        course: 'Business Administration',
        enrollmentDate: '2024-02-20',
        dateOfBirth: '2008-08-22',
        address: '456 Oak Ave, City, State',
        grade: 'B+',
        status: 'Active',
        grades: {
          'Mathematics': 82,
          'Physics': 78,
          'Computer Science': 88,
          'English': 92,
          'Chemistry': 85
        },
        attendance: [
          { date: '2024-12-20', status: 'present' },
          { date: '2024-12-21', status: 'present' },
          { date: '2024-12-22', status: 'absent' },
          { date: '2024-12-23', status: 'present' },
          { date: '2024-12-24', status: 'present' }
        ]
      },
      {
        id: '3',
        name: 'Mike Johnson',
        studentId: 'STU-003',
        email: 'mike@example.com',
        phone: '+1-234-567-8903',
        class: '11-A',
        course: 'Engineering',
        enrollmentDate: '2023-09-10',
        dateOfBirth: '2007-11-30',
        address: '789 Pine Rd, City, State',
        grade: 'A-',
        status: 'Active',
        grades: {
          'Mathematics': 98,
          'Physics': 95,
          'Computer Science': 90,
          'English': 88,
          'Chemistry': 93
        },
        attendance: [
          { date: '2024-12-20', status: 'present' },
          { date: '2024-12-21', status: 'present' },
          { date: '2024-12-22', status: 'present' },
          { date: '2024-12-23', status: 'present' },
          { date: '2024-12-24', status: 'absent' }
        ]
      },
      {
        id: '4',
        name: 'Sarah Williams',
        studentId: 'STU-004',
        email: 'sarah@example.com',
        phone: '+1-234-567-8904',
        class: '10-A',
        course: 'Computer Science',
        enrollmentDate: '2024-01-15',
        dateOfBirth: '2008-03-18',
        address: '321 Elm St, City, State',
        grade: 'B',
        status: 'Active',
        grades: {
          'Mathematics': 80,
          'Physics': 82,
          'Computer Science': 85,
          'English': 88,
          'Chemistry': 79
        },
        attendance: [
          { date: '2024-12-20', status: 'present' },
          { date: '2024-12-21', status: 'absent' },
          { date: '2024-12-22', status: 'present' },
          { date: '2024-12-23', status: 'present' },
          { date: '2024-12-24', status: 'present' }
        ]
      },
      {
        id: '5',
        name: 'David Brown',
        studentId: 'STU-005',
        email: 'david@example.com',
        phone: '+1-234-567-8905',
        class: '11-B',
        course: 'Engineering',
        enrollmentDate: '2023-09-10',
        dateOfBirth: '2007-07-25',
        address: '654 Maple Dr, City, State',
        grade: 'C+',
        status: 'Inactive',
        grades: {
          'Mathematics': 72,
          'Physics': 68,
          'Computer Science': 75,
          'English': 78,
          'Chemistry': 70
        },
        attendance: [
          { date: '2024-12-20', status: 'absent' },
          { date: '2024-12-21', status: 'absent' },
          { date: '2024-12-22', status: 'present' },
          { date: '2024-12-23', status: 'absent' },
          { date: '2024-12-24', status: 'present' }
        ]
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    const newId = Date.now().toString();
    const newStudent = {
      ...student,
      id: newId,
      studentId: `STU-${String(students.length + 1).padStart(3, '0')}`,
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      grades: student.grades || {},
      attendance: student.attendance || []
    };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (id, updatedData) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, ...updatedData } : student
    ));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const getStudentById = (id) => {
    return students.find(student => student.id === id);
  };

  const value = {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
};
