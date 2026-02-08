import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const WardenDashboard = () => {
    const { token } = useContext(AuthContext);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [remarks, setRemarks] = useState({});

    useEffect(() => {
        fetchPending();
    }, []);

    const fetchPending = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            const res = await axios.get('/api/gatepasses/pending', config);
            setPendingRequests(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleAction = async (id, status) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            await axios.put(`/api/gatepasses/${id}/status`, { status, remarks: remarks[id] }, config);
            alert(`Gatepass ${status}`);
            fetchPending();
        } catch (err) {
            console.error(err);
            alert('Error updating status');
        }
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Warden Dashboard</h1>
            <div className="card">
                <h2 style={{ marginBottom: '1rem' }}>Pending Requests</h2>
                {pendingRequests.length === 0 ? <p>No pending requests</p> : (
                    <div className="grid grid-2">
                        {pendingRequests.map(gp => (
                            <div key={gp._id} style={{ border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem' }}>
                                <h3>{gp.studentId.name}</h3>
                                <p>Roll: {gp.studentId.rollNumber}</p>
                                <p>Reason: {gp.reason}</p>
                                <p>Exit: {new Date(gp.exitTime).toLocaleString()}</p>
                                <p>Return: {new Date(gp.expectedReturnTime).toLocaleString()}</p>

                                <div className="input-group" style={{ marginTop: '1rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Remarks (Optional)"
                                        value={remarks[gp._id] || ''}
                                        onChange={(e) => setRemarks({ ...remarks, [gp._id]: e.target.value })}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                    <button onClick={() => handleAction(gp._id, 'Approved')} className="btn btn-primary" style={{ backgroundColor: '#10b981' }}>Approve</button>
                                    <button onClick={() => handleAction(gp._id, 'Rejected')} className="btn btn-danger">Reject</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WardenDashboard;
