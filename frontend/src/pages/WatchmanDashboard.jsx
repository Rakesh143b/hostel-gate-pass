import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const WatchmanDashboard = () => {
    const { token } = useContext(AuthContext);
    const [approvedRequests, setApprovedRequests] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchApproved();
    }, []);

    const fetchApproved = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            const res = await axios.get('/api/gatepasses/approved', config);
            setApprovedRequests(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleAction = async (id, type) => {
        if (!confirm(`Confirm ${type}?`)) return;
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            await axios.put(`/api/gatepasses/${id}/entry-exit`, { type }, config);
            alert(`${type} Recorded`);
            fetchApproved();
        } catch (err) {
            console.error(err);
            alert('Error recording action');
        }
    };

    const filteredRequests = approvedRequests.filter(gp =>
        gp.studentId.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gp.studentId.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Watchman Dashboard</h1>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>Approved Gatepasses</h2>
                    <input
                        type="text"
                        placeholder="Search Name or Roll No"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
                    />
                </div>

                {filteredRequests.length === 0 ? <p>No approved requests found</p> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
                                <th style={{ padding: '0.5rem' }}>Student</th>
                                <th style={{ padding: '0.5rem' }}>Roll No</th>
                                <th style={{ padding: '0.5rem' }}>Reason</th>
                                <th style={{ padding: '0.5rem' }}>Exit Time</th>
                                <th style={{ padding: '0.5rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map(gp => (
                                <tr key={gp._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '0.5rem' }}>{gp.studentId.name}</td>
                                    <td style={{ padding: '0.5rem' }}>{gp.studentId.rollNumber}</td>
                                    <td style={{ padding: '0.5rem' }}>{gp.reason}</td>
                                    <td style={{ padding: '0.5rem' }}>{new Date(gp.exitTime).toLocaleString()}</td>
                                    <td style={{ padding: '0.5rem' }}>
                                        {!gp.actualExitTime ? (
                                            <button onClick={() => handleAction(gp._id, 'exit')} className="btn btn-primary">Mark Exit</button>
                                        ) : !gp.actualEntryTime ? (
                                            <button onClick={() => handleAction(gp._id, 'entry')} className="btn" style={{ backgroundColor: '#10b981', color: 'white' }}>Mark Entry</button>
                                        ) : (
                                            <span className="status-badge status-completed">Completed</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default WatchmanDashboard;
