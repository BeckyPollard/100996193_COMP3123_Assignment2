import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {signupUser} from '../api/authApi';
import {extractErrorMessages} from '../utils/utils.js';

const SignUp = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev) => ({...prev, [name]: value}));
  };

  const validate = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!formData.username.trim()) {
      errors.username = 'Username is required.';
    } else if(formData.username.trim().length < 3) {
      errors.username = 'Username must be at least 3 characters.';
    }

    if(!formData.email.trim()) {
      errors.email = 'Email is required.';
    } else if(!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if(!formData.password) {
      errors.password = 'Password is required.';
    } else if(formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if(formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if(!validate()) return;

    setIsSubmitting(true);
    try {
      await signupUser({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password
      });
      navigate('/login', {
        state: {message: 'Account created! Please log in.'}
      });
    } catch(err) {
      setServerError(extractErrorMessages(err, 'Registration failed. Please check your details.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id='signup-page'>
      <h2>Create Account</h2>

      <section className='error'>
        <p>&nbsp;{serverError && <>{serverError}</>}</p>
      </section>

      <form onSubmit={handleSubmit} noValidate>
        <section>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            placeholder="Choose a username"
            disabled={isSubmitting}
            autoComplete="username"
          />
          <p className='error'>
            &nbsp;{fieldErrors.username && <>{fieldErrors.username}</>}
          </p>

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            disabled={isSubmitting}
            autoComplete="email"
          />
          <p className='error'>
            &nbsp;{fieldErrors.email && <>{fieldErrors.email}</>}
          </p>
        </section>

        <section>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            disabled={isSubmitting}
            autoComplete="new-password"
          />
          <p className='error'>
            &nbsp;{fieldErrors.password && <>{fieldErrors.password}</>}
          </p>

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            disabled={isSubmitting}
            autoComplete="new-password"
          />
          <p className='error'>
            &nbsp;{fieldErrors.confirmPassword && <>{fieldErrors.confirmPassword}</>}
          </p>
        </section>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>

      <p className="auth-footer">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
};

export default SignUp;
