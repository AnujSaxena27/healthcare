import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ui/Toast';
import { Layout } from './components/layout/Layout';

// Pages
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { PatientVisits } from './pages/PatientVisits';

const PlaceholderPage = ({ title }) => (
  <div className="flex h-[60vh] items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
    <h2 className="text-xl font-medium text-gray-500 dark:text-gray-400">{title} Module Coming Soon</h2>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="patients" element={<PlaceholderPage title="Patients" />} />
                <Route path="appointments" element={<PlaceholderPage title="Appointments" />} />
                <Route path="patient-visits" element={<PatientVisits />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
