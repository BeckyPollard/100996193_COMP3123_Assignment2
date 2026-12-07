import { Link } from 'react-router-dom';

// TODO
// - Conditionally render nav items based on auth status

const Header = () => {
  return (
    <header>
      <div>
        <h1>Employee Management</h1>
        <nav>
          <ul>
            {/* TODO: MAKE THEM ONLY RENDER IF LOGGED OUT */}
            <li><Link to="/login">Log In</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
            {/* TODO: MAKE THEM ONLY RENDER IF LOGGED IN */}
            <li><Link to="/employees">Employees</Link></li>
            <li>Sign Out</li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
