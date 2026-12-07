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
