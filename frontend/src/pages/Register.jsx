import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student', // Default role
        rollNumber: '',
        roomNumber: '',
        hostelName: '',
    });

    const navigate = useNavigate();

    const { name, email, password, role, rollNumber, roomNumber, hostelName } = formData;

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/auth/register', formData);
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            console.error(err.response.data);
            alert(err.response.data.message || 'Registration failed');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '500px', marginTop: '2rem' }}>
            <div className="card">
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Register</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Full Name</label>
                        <input type="text" name="name" value={name} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={email} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" name="password" value={password} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label>Role</label>
                        <select name="role" value={role} onChange={handleChange}>
                            <option value="student">Student</option>
                            <option value="warden">Warden</option>
                            <option value="watchman">Watchman</option>
                        </select>
                    </div>

                    {role === 'student' && (
                        <>
                            <div className="input-group">
                                <label>Roll Number</label>
                                <input type="text" name="rollNumber" value={rollNumber} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label>Room Number</label>
                                <input type="text" name="roomNumber" value={roomNumber} onChange={handleChange} required />
                            </div>
                            <div className="input-group">
                                <label>Hostel Name</label>
                                <input type="text" name="hostelName" value={hostelName} onChange={handleChange} required />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register</button>
                </form>
            </div>
        </div>
    );
};

export default Register;
