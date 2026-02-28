import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Payroll from './pages/Payroll';
import Recruitment from './pages/Recruitment';
import Profile from './pages/Profile';

// Placeholder components for other pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="glass-card p-10 text-center">
    <h2 className="text-2xl font-bold mb-4">{title} Module</h2>
    <p className="text-slate-500">This module is currently under development to ensure strict Indian compliance.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="payroll" element={<Payroll />} />
          <Route path="recruitment" element={<Recruitment />} />
          <Route path="leaves" element={<Placeholder title="Leave Requests" />} />
          <Route path="reports" element={<Placeholder title="Reports & Analytics" />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
