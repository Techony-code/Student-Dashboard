import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';

const StudentCard = ({ student }) => {
  const { deleteStudent } = useStudents();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      deleteStudent(student.id);
    }
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{student.name}</h3>
          <p className="text-gray-600">{student.email}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(student.status)}`}>
          {student.status}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Course:</span>
          <span className="font-medium text-gray-900">{student.course}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Grade:</span>
          <span className="font-medium text-gray-900">{student.grade}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Enrolled:</span>
          <span className="font-medium text-gray-900">{new Date(student.enrollmentDate).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t">
        <Link
          to={`/student/${student.id}`}
          className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-center"
        >
          View Details
        </Link>
        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
