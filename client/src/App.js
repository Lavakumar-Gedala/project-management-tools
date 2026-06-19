import React, { Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import CircularProgress from '@mui/material/CircularProgress';
import { theme } from './theme';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import './App.css';

// Lazy-loaded components
const Hero = React.lazy(() => import('./components/hero'));
const Login = React.lazy(() => import('./components/login'));
const Register = React.lazy(() => import('./components/register'));
const Dashboard = React.lazy(() => import('./components/dashboard'));
const TaskManagement = React.lazy(() => import('./components/taskmanagement'));
const TeamCollaboration = React.lazy(() => import('./components/teamcollabaration'));
const ProgressTracking = React.lazy(() => import('./components/progresstracking'));
const SmartNotifications = React.lazy(() => import('./components/smartnotifications'));
const ProgressGraph = React.lazy(() => import('./components/progressgraph'));

// React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <Router>
            <Layout>
              <Suspense
                fallback={
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                    <CircularProgress />
                  </div>
                }
              >
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Hero />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Feature Pages (Public or Private depending on your decision) */}
                  <Route path="/task-management" element={<TaskManagement />} />
                  <Route path="/team-collaboration" element={<TeamCollaboration />} />
                  <Route path="/progress-tracking" element={<ProgressTracking />} />
                  <Route path="/smart-notifications" element={<SmartNotifications />} />

                  {/* Protected Routes */}
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/progress-graph"
                    element={
                      <ProtectedRoute>
                        <ProgressGraph />
                      </ProtectedRoute>
                    }
                  />

                  {/* Redirect unmatched routes to home */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </Layout>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
