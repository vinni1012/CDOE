import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TicketProvider } from './context/TicketContext';
import LoginForm from './components/LoginForm';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';

const AppContent: React.FC = () => {
  const { user, isAdmin, isStudent } = useAuth();

  if (!user) {
    return <LoginForm />;
  }

  if (isStudent) {
    return <StudentDashboard />;
  }

  if (isAdmin) {
    return <AdminDashboard />;
  }

  return null;
};

function App() {
  return (
    <AuthProvider>
      <TicketProvider>
        <AppContent />
      </TicketProvider>
    </AuthProvider>
  );
}

export default App;