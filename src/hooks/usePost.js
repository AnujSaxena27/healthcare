import { useState, useCallback } from 'react';

export const usePost = (apiFunc) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const response = await apiFunc(...args);
      setSuccess(true);
      return response.data;
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunc]);

  return { execute, loading, error, success };
};
