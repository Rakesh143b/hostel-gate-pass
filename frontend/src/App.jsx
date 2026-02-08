import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import StudentDashboard from './pages/StudentDashboard';
import WardenDashboard from './pages/WardenDashboard';
import WatchmanDashboard from './pages/WatchmanDashboard';
import { useContext } from 'react';
import AuthContext from './context/AuthContext';

const PrivateRoute = ({ children, role }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (role && user.role !== role) {
        return <Navigate to="/" />;
    }

    return children;
};

function App() {
    return (
        <Router>
            <Navbar />
            <div className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route
                        path="/student-dashboard"
                        element={
                            <PrivateRoute role="student">
                                <StudentDashboard />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/warden-dashboard"
                        element={
                            <PrivateRoute role="warden">
                                <WardenDashboard />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/watchman-dashboard"
                        element={
                            <PrivateRoute role="watchman">
                                <WatchmanDashboard />
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
