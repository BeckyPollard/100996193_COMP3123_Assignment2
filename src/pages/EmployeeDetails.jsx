import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {getEmployeeById} from '../api/employeeApi';
import {extractErrorMessages, formatSalary, formatDateDisplay, getProfileImageUrl} from '../utils/utils';

const EmployeeDetails = () => {
  const {id} = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await getEmployeeById(id);
        setEmployee(response.data);
      } catch(err) {
        setError(extractErrorMessages(err, 'Unable to load employee details.'));
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if(loading) return <p>Loading employee details...</p>;
  if(error) {
    return (
      <section className='view-employee-page'>
        <div className='error'>{error}</div>
        <Link to='/employees' className='btn btn-secondary'>← Back to Employees</Link>
      </section>
    );
  }
  if(!employee) return null;

  const imgUrl = getProfileImageUrl(employee.profile_picture);

  return (
    <section id='view-employee-page'>
      <h2>Employee Details</h2>
      <div>
        <button>
          <Link to={`/employees/${employee._id}/edit`}>Edit</Link>
        </button>
        <button>
          <Link to='/employees'>Cancel</Link>
        </button>
      </div>


      {imgUrl ? (
        <img
          src={imgUrl}
          alt={`${employee.first_name} ${employee.last_name}`}
          className='avatar-large'
        />
      ) : (
        <div className='placeholder-img'>
          {employee.first_name?.[0]}
          {employee.last_name?.[0]}
        </div>
      )}

      <table>
        <thead>
          <th>Full Name</th>
          <th>Email</th>
          <th>Position</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Date Joined</th>
        </thead>
        <tbody>
          <td>{employee.first_name} {employee.last_name}</td>
          <td>{employee.email}</td>
          <td>{employee.position}</td>
          <td>{employee.department}</td>
          <td>{formatSalary(employee.salary)}</td>
          <td>{formatDateDisplay(employee.date_of_joining)}</td>
        </tbody>
      </table>

    </section>
  );
}

export default EmployeeDetails;
