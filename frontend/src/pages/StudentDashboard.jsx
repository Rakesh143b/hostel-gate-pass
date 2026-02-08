import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const StudentDashboard = () => {
    const { token } = useContext(AuthContext);
    const [gatepasses, setGatepasses] = useState([]);
    const [formData, setFormData] = useState({
        reason: '',
        exitTime: '',
        expectedReturnTime: ''
    });

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            const res = await axios.get('/api/gatepasses/my-history', config);
            setGatepasses(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            await axios.post('/api/gatepasses/apply', formData, config);
            alert('Gatepass Applied Successfully');
            setFormData({ reason: '', exitTime: '', expectedReturnTime: '' });
            fetchHistory();
        } catch (err) {
            console.error(err);
            alert('Error applying gatepass');
        }
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Student Dashboard</h1>

            <div className="grid grid-2">
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Apply for Gatepass</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Reason</label>
                            <input type="text" name="reason" value={formData.reason} onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                            <label>Exit Time</label>
                            <input type="datetime-local" name="exitTime" value={formData.exitTime} onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                            <label>Expected Return Time</label>
                            <input type="datetime-local" name="expectedReturnTime" value={formData.expectedReturnTime} onChange={handleChange} required />
                        </div>
                        <button type="submit" className="btn btn-primary">Apply Gatepass</button>
                    </form>
                </div>

                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>My History</h2>
                    {gatepasses.length === 0 ? <p>No history found</p> : (
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {gatepasses.map(gp => (
                                <div key={gp._id} style={{ border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span className={`status-badge status-${gp.status.toLowerCase()}`}>{gp.status}</span>
                                        <small>{new Date(gp.createdAt).toLocaleDateString()}</small>
                                    </div>
                                    <p><strong>Reason:</strong> {gp.reason}</p>
                                    <p><strong>Exit:</strong> {new Date(gp.exitTime).toLocaleString()}</p>
                                    <p><strong>Return:</strong> {new Date(gp.expectedReturnTime).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
