import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {getEmployees, searchEmployees, deleteEmployee} from '../api/employeeApi';
import {extractErrorMessages, formatSalary, formatDateDisplay, getProfileImageUrl} from '../utils/utils';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');

  const isSearching = Boolean(department.trim() || position.trim());

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        if(!department.trim() && !position.trim()) {
          const response = await getEmployees();
          setEmployees(response.data);
        } else {
          const params = {};

          if(department.trim()) {
            params.department = department.trim();
          }
          if(position.trim()) {
            params.position = position.trim();
          }

          const response = await searchEmployees(params);
          setEmployees(response.data);
        }
      } catch(err) {
        setError(extractErrorMessages(err, 'Failed to load employees!!'));
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [department, position]);

  const handleClearSearch = () => {
    setDepartment('');
    setPosition('');
  };

  const handleDelete = async (emp) => {
    const confirmed = window.confirm(`Are you sure you want to delete ${emp.first_name} ${emp.last_name}? This cannot be undone. We promise the associated human will not be deleted IRL.`);
    if(!confirmed) return;

    setDeletingId(emp._id);
    setError('');

    try {
      await deleteEmployee(emp._id);
      setEmployees((prev) => prev.filter((item) => item._id !== emp._id));
    } catch(err) {
      setError(extractErrorMessages(err, 'Failed to delete employee.'));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section id='employees-page'>
      <h2>My Employees</h2>
      <button><Link to='/employees/add'>+ Add Employee</Link></button>

      {error && <div>{error}</div>}

      <div className='search'>
        <div>
          <label htmlFor='search-department'>Department:</label>
          <input
            id='search-department'
            type='text'
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder='Filter by department'
          />
        </div>

        <div>
          <label htmlFor='search-position'>Position:</label>
          <input
            id='search-position'
            type='text'
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder='Filter by position'
          />
        </div>

        <button type='button' onClick={handleClearSearch} disabled={!isSearching}>
          Clear Search
        </button>
      </div>

      <div className='error'>
        <p>&nbsp;{error && <>{error}</>}</p>
      </div>

      {loading ? (
        <p className='emptyState'>Loading employees...</p>
      ) : employees.length === 0 ? (
          <p className='emptyState'>
            {isSearching ? 'No employees matching your search.' : 'No employees... yet!'}
          </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Date Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => {
              const imgUrl = getProfileImageUrl(emp.profile_picture);
              return (
                <tr key={emp._id}>
                  <td>
                    <div>
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={`${emp.first_name} ${emp.last_name}`}
                        />
                      ) : (
                        <div className='placeholder-img'>
                          {emp.first_name?.[0]}{emp.last_name?.[0]}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>{emp.first_name} {emp.last_name}</td>
                  <td>{emp.position}</td>
                  <td>{emp.department}</td>
                  <td>{formatSalary(emp.salary)}</td>
                  <td>{formatDateDisplay(emp.date_of_joining)}</td>
                  <td>
                    <div>
                      <Link to={`/employees/${emp._id}`}>
                        <button>View</button>
                      </Link>
                      <Link to={`/employees/${emp._id}/edit`}>
                        <button>Edit</button>
                      </Link>
                      <button
                        type='button'
                        disabled={deletingId === emp._id}
                        onClick={() => handleDelete(emp)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default EmployeeList;
