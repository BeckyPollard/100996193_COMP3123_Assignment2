import {Link, useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';

// TODO
// - Conditionally render nav items based on auth status

const Header = () => {
  const {isAuthenticated, logout} = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', {replace: true});
  };

  return (
    <header>
      <div>
        <h1>Employee Management</h1>
        <nav>
          <ul>
            {!isAuthenticated ? (
              <>
                <li><Link to="/login">Log In</Link></li>
                <li><Link to="/signup">Sign Up</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/employees">Employees</Link></li>
                <li><Link to="/employees/add">Add Employee</Link></li>
                <li onClick={handleLogout}>
                  <a onClick={handleLogout}>Sign Out</a>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
