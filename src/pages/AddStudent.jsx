import { useNavigate } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import StudentForm from '../components/StudentForm';

const AddStudent = () => {
  const navigate = useNavigate();
  const { addStudent } = useStudents();

  const handleSubmit = (formData) => {
    addStudent(formData);
    navigate('/students');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Add New Student</h1>
        <p className="text-gray-600 mt-2">Fill in the student information below</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <StudentForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default AddStudent;
