import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginUser } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { extractErrorMessages } from '../utils/utils.js';

const LogIn = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/employees';

  const validate = () => {
    const errors = {};
    if (!identifier.trim()) {errors.identifier = 'Username or email is required.'}
    if (!password) {errors.password = 'Password is required.'}
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const trimmed = identifier.trim();
      const payload = trimmed.includes('@')
        ? { email: trimmed, username: trimmed, password }
        : { username: trimmed, password };

      const response = await loginUser(payload);
      const token = response.data.jwt_token || response.data.token;

      if (!token) {
        throw new Error('Auth token missing from server response.');
      }

      localStorage.setItem('token', token);
      login(token, response.data.user || { username: trimmed });
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(extractErrorMessages(err, 'Invalid username/email or password or whatever.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id='login-page'>
      <h2>Sign In</h2>

      <div className='error'>
        <p>&nbsp;{serverError && <>{serverError}</>}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor='identifier'>Username or Email</label>
          <input
            id='identifier'
            type='text'
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder='Enter username or email'
            disabled={isSubmitting}
            autoComplete='username'
          />
          <p className='error'>
            &nbsp;{fieldErrors.identifier && <>{fieldErrors.identifier}</>}
          </p>
        </div>

        <div>
          <label htmlFor='password'>Password</label>
          <input
            id='password'
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Enter password'
            disabled={isSubmitting}
            autoComplete='current-password'
          />
          <p className='error'>
            &nbsp;{fieldErrors.password && <>{fieldErrors.password}</>}
          </p>
        </div>

        <button type='submit' disabled={isSubmitting}>
          Log In
        </button>
      </form>

      <p>
        Don't have an account? <Link to='/signup'>You can make one!</Link>
      </p>
    </section>
  );
}

export default LogIn;
