import {Routes, Route, Navigate} from 'react-router-dom';
import {ProtectedRoute, PublicOnlyRoute} from './components/RouteGuards';
import LogIn from './pages/LogIn';
import SignUp from './pages/SignUp';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EmployeeDetails from './pages/EmployeeDetails';
import EditEmployee from './pages/EditEmployee';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/employees" replace />} />

      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/employees/add" element={<AddEmployee />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/employees/:id/edit" element={<EditEmployee />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
