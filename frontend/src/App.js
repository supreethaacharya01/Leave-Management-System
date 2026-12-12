import './App.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';

import EmployeeDashboard from './Employee/EmployeeDashboard';
import ApplyLeave from './Employee/ApplyLeave';
import LeaveHistry from './Employee/LeaveHistry';
import LeaveBalance from './Employee/LeaveBalance';

import AdminDashboard from './Admin/AdminDashboard';
import LeaveApplications from './Admin/LeaveApplication';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Employee Routes */}
        <Route
          path="/employee"
          element={
            <ProtectedRoute allowedRole="employee">
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/apply-leave"
          element={
            <ProtectedRoute allowedRole="employee">
              <ApplyLeave />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave-history"
          element={
            <ProtectedRoute allowedRole="employee">
              <LeaveHistry />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave-balance"
          element={
            <ProtectedRoute allowedRole="employee">
              <LeaveBalance />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin" element={
  <ProtectedRoute allowedRole="admin">
    <AdminDashboard />
  </ProtectedRoute>
} />

<Route path="/admin/leaves" element={
  <ProtectedRoute allowedRole="admin">
    <AdminDashboard />
  </ProtectedRoute>
} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;