import {API_BASE_URL} from '../api/axios';

export const extractErrorMessages = (err, fallback = 'Something went wrong. Please try again.') => {
  if (!err.response) {
    return 'Network error: Unable to reach the server!!';
  }

  const { status, data } = err.response;

  if (status === 429) {
    return data?.error || data?.message || 'Too many attempts! Please wait for some time and try again. Go for a walk. Enjoy your time on Earth. Come back later.';
  }

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    // just a fancy shmancy way to render multiple errors
    return data.errors.map((e) => e.msg).join(' → ');
  }

  return data?.message || data?.error || fallback;
};

export const formatSalary = (amount) => {
  const num = Number(amount);
  if(Number.isNaN(num)) return '$0.00';
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(num);
};

export const formatDateDisplay = (isoString) => {
  if(!isoString) return 'N/A';
  const date = new Date(isoString);
  if(Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC', // prevents off-by-one day shifts from UTC timestamps
  });
};

export const formatDateInput = (isoString) => {
  if(!isoString) return '';
  const date = new Date(isoString);
  if(Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
};

export const getProfileImageUrl = (profilePicturePath) => {
  if(!profilePicturePath) return null;
  if(profilePicturePath.startsWith('http')) return profilePicturePath;
  const cleanBase = API_BASE_URL.replace(/\/+$/, '');
  const cleanPath = profilePicturePath.startsWith('/')
    ? profilePicturePath
    : `/${profilePicturePath}`;
  return `${cleanBase}${cleanPath}`;
};

