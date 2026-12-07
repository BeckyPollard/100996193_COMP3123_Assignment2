import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {createEmployee} from '../api/employeeApi';
import EmployeeForm from '../components/EmployeeForm';
import {extractErrorMessages} from '../utils/utils';

const AddEmployee = () => {
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleCreate = async (formData) => {
    setServerError('');
    setIsSubmitting(true);
    try {
      await createEmployee(formData);
      navigate('/employees');
    } catch(err) {
      setServerError(extractErrorMessages(err, 'Failed to create employee.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id='add-employees-page'>
      <h2>Add New Employee</h2>
      <button><Link to='/employees'>Cancel</Link></button>
      <EmployeeForm
        onSubmit={handleCreate}
        isSubmitting={isSubmitting}
        serverError={serverError}
        submitLabel='Create'
      />
    </section>
  );
}

export default AddEmployee;
