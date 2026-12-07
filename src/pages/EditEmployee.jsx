import {useEffect, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {getEmployeeById, updateEmployee} from '../api/employeeApi';
import EmployeeForm from '../components/EmployeeForm';
import {extractErrorMessages} from '../utils/utils';

const EditEmployee = () => {
  const {id} = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchEmployee = async () => {
      setLoading(true);
      setLoadError('');
      try {
        const response = await getEmployeeById(id);
        setEmployee(response.data);
      } catch(err) {
        setLoadError(extractErrorMessages(err, 'Failed to load employee record.'));
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleUpdate = async (formData) => {
    setServerError('');
    setIsSubmitting(true);
    try {
      await updateEmployee(id, formData);
      navigate('/employees');
    } catch(err) {
      setServerError(extractErrorMessages(err, 'Failed to update employee.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if(loading) return <p>Loading employee...</p>;
  if(loadError) {
    return (
      <section>
        <div className='error'>{loadError}</div>
        <button><Link to='/employees' >Back to Employees</Link></button>
      </section>
    );
  }

  return (
    <section id='edit-employee-page'>
      <h2>Edit Employee</h2>
      <button><Link to='/employees'>Cancel</Link></button>
      <EmployeeForm
        initialData={employee}
        onSubmit={handleUpdate}
        isSubmitting={isSubmitting}
        serverError={serverError}
        submitLabel='Update Employee'
      />
    </section>
  );
}

export default EditEmployee;
