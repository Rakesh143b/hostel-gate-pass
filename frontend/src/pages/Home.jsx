
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                Hostel Gatepass Management System
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#6b7280' }}>
                Secure and efficient gatepass management for students, wardens, and watchmen.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <Link to="/login" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
                    Login
                </Link>
                <Link to="/register" className="btn" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem', backgroundColor: '#e5e7eb' }}>
                    Register
                </Link>
            </div>

            <div className="grid grid-3" style={{ marginTop: '4rem', textAlign: 'left' }}>
                <div className="card">
                    <h2 style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>For Students</h2>
                    <p>Apply for gatepasses online and track your approval status in real-time. View your complete history.</p>
                </div>
                <div className="card">
                    <h2 style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>For Wardens</h2>
                    <p>Manage gatepass requests efficiently with instant approval or rejection capabilities.</p>
                </div>
                <div className="card">
                    <h2 style={{ marginBottom: '0.5rem', color: 'var(--primary-color)' }}>For Watchmen</h2>
                    <p>Verify approved gatepasses via digital records and precisely log entry and exit times.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
