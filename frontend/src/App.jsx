import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import DashboardPage from './features/dashboard/DashboardPage';
import RecordsPage from './features/finance/RecordsPage';
import UsersPage from './features/users/UsersPage';
import MonthlyChart from './features/dashboard/MonthlyChart';
import CategoryChart from './features/dashboard/CategoryChart';
import SummaryCards from './features/dashboard/SummaryCards';
import RecentActivity from './features/dashboard/RecentActivity';

function AnalyticsPage() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ marginBottom: '8px' }}>Analytics</h1>
        <p className="text-muted">Deep dive into financial data.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '24px',
        marginBottom: '24px'
      }}>
        <MonthlyChart />
        <CategoryChart />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="bottom-right" toastOptions={{ className: 'font-primary', style: { borderRadius: 0, border: '2px solid black', fontWeight: 600 } }} />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes inside Layout */}
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            
            <Route path="dashboard" element={
              <ProtectedRoute roles={['viewer', 'analyst', 'admin']}>
                <DashboardPage />
              </ProtectedRoute>
            } />
            
            <Route path="records" element={
              <ProtectedRoute roles={['viewer', 'analyst', 'admin']}>
                <RecordsPage />
              </ProtectedRoute>
            } />
            
            <Route path="analytics" element={
              <ProtectedRoute roles={['analyst', 'admin']}>
                <AnalyticsPage />
              </ProtectedRoute>
            } />
            
            <Route path="users" element={
              <ProtectedRoute roles={['admin']}>
                <UsersPage />
              </ProtectedRoute>
            } />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
