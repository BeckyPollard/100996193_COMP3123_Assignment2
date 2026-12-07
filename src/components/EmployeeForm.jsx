import { useState, useEffect } from 'react';
import {Link} from 'react-router-dom';
import { formatDateInput, getProfileImageUrl } from '../utils/utils';

const EmployeeForm = ({ initialData = null, onSubmit, isSubmitting = false, serverError = '', submitLabel = 'Save Employee'}) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    position: '',
    salary: '',
    date_of_joining: '',
    department: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        first_name: initialData.first_name || '',
        last_name: initialData.last_name || '',
        email: initialData.email || '',
        position: initialData.position || '',
        salary: initialData.salary ?? '',
        date_of_joining: formatDateInput(initialData.date_of_joining),
        department: initialData.department || '',
      });
      if (initialData.profile_picture) {
        setPreviewUrl(getProfileImageUrl(initialData.profile_picture));
      }
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpg', 'image/jpeg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      setFieldErrors((prev) => ({
        ...prev,
        profile_picture: 'Only JPG or PNG images are allowed.',
      }));
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB
      setFieldErrors((prev) => ({
        ...prev,
        profile_picture: 'Image must be smaller than 2 MB.',
      }));
      e.target.value = '';
      return;
    }

    setFieldErrors((prev) => ({ ...prev, profile_picture: undefined }));
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const validate = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.first_name.trim()) errors.first_name = 'First name is required.';
    if (!formData.last_name.trim()) errors.last_name = 'Last name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!formData.position.trim()) errors.position = 'Position is required.';
    if (formData.salary === '' || Number(formData.salary) < 0) {
      errors.salary = 'Salary must be a positive number.';
    }
    if (!formData.department.trim()) errors.department = 'Department is required.';
    if (!formData.date_of_joining) errors.date_of_joining = 'Date of joining is required.';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = new FormData();
    payload.append('first_name', formData.first_name.trim());
    payload.append('last_name', formData.last_name.trim());
    payload.append('email', formData.email.trim());
    payload.append('position', formData.position.trim());
    payload.append('salary', Number(formData.salary));
    payload.append('date_of_joining', formData.date_of_joining);
    payload.append('department', formData.department.trim());

    if (selectedFile) {
      payload.append('profile_picture', selectedFile);
    }

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {serverError && <div className='error'>{serverError}</div>}

      <section>
        <label htmlFor='first_name'>First Name</label>
        <input
          id='first_name'
          name='first_name'
          type='text'
          value={formData.first_name}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.first_name && fieldErrors.first_name}
        </p>

        <label htmlFor='last_name'>Last Name</label>
        <input
          id='last_name'
          name='last_name'
          type='text'
          value={formData.last_name}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.last_name && fieldErrors.last_name}
        </p>
      </section>

      <section>
        <label htmlFor='email'>Email</label>
        <input
          id='email'
          name='email'
          type='email'
          value={formData.email}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.email && fieldErrors.email}
        </p>
      </section>

      <section>
        <label htmlFor='position'>Position</label>
        <input
          id='position'
          name='position'
          type='text'
          value={formData.position}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.position && fieldErrors.position}
        </p>

        <label htmlFor='department'>Department</label>
        <input
          id='department'
          name='department'
          type='text'
          value={formData.department}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.position && fieldErrors.position}
        </p>

        <label htmlFor='salary'>Salary</label>
        <input
          id='salary'
          name='salary'
          type='number'
          min='0'
          step='0.01'
          value={formData.salary}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.salary && fieldErrors.salary}
        </p>
      </section>

      <section>
        <label htmlFor='date_of_joining'>Date of Joining</label>
        <input
          id='date_of_joining'
          name='date_of_joining'
          type='date'
          value={formData.date_of_joining}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.date_of_joining && fieldErrors.date_of_joining}
        </p>
      </section>

      <section>
        <label htmlFor='profile_picture'>Profile Picture (JPG, JPEG, PNG Max 2 MB)</label>
        <input
          id='profile_picture'
          name='profile_picture'
          type='file'
          accept='image/jpg, image/jpeg,image/png'
          onChange={handleFileChange}
          disabled={isSubmitting}
        />
        <p className='error'>
          &nbsp;{fieldErrors.profile_picture && fieldErrors.profile_picture}
        </p>
        {previewUrl && (
          <div>
            <img src={previewUrl} alt='Profile preview' />
          </div>
        )}
      </section>

      <button type='submit' disabled={isSubmitting}>
        {submitLabel}
      </button>
      <button type='submit' disabled={isSubmitting}>
        <Link to='/employees' className='btn btn-secondary'>Cancel</Link>
      </button>
    </form>
  );
}

export default EmployeeForm
