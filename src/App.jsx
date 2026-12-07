import {Routes, Route, Navigate} from 'react-router-dom';
import {ProtectedRoute, PublicOnlyRoute} from './components/RouteGuards';
import Header from './components/Header';
import LogIn from './pages/LogIn';
import SignUp from './pages/SignUp';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EmployeeDetails from './pages/EmployeeDetails';
import EditEmployee from './pages/EditEmployee';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';

// TODO LIST
// - make nav items conditionally render if logged in/out

export default function App() {
  return (
    <>
      <Header />
      <main>
        <div>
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
        </div>
      </main>
      <Footer />
    </>
  );
}
