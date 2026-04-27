import { createContext, useState, useEffect, useContext } from 'react';
import { getLoggedUser, login as authLogin, logout as authLogout } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const response = await getLoggedUser();
      if (response.data.message && response.data.message !== 'Guest') {
        setUser({ username: response.data.message });
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (usr, pwd) => {
    const res = await authLogin(usr, pwd);
    // Usually Frappe sends message: "Logged In"
    // Fetch user details again to persist
    await checkAuth();
    return res;
  };

  const logout = async () => {
    await authLogout();
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
