import { useState, useCallback } from 'react';

export const useFetch = (apiFunc) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiFunc(...args);
      // Frappe resource API structure returns data inside `response.data.data`
      // Or fallback to response.data if we aren't using Frappe specifically
      const resultData = response?.data?.data || response?.data || [];
      setData(resultData);
      return resultData;
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunc]);

  return { execute, data, loading, error };
};
