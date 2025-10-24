import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PendingRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchRequests = async () => {
    try {
      const res = await axios.get('http://localhost:4000/leave/pending', {
        headers: {
          Authorization: localStorage.getItem('accessToken'),
        },
      });
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);
  const handleApprove = async (id) => {
    try {
      await axios.post(`http://localhost:4000/leaves/approve/${id}`);
      alert('Leave approved successfully!');
      fetchRequests();
    } catch (err) {
      console.error(err);
      alert('Failed to approve leave');
    }
  };

  if (loading) return <div className="p-4 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Pending Leave Requests</h1>

      {requests.length === 0 ? (
        <p className="text-gray-600">No pending requests 🎉</p>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-white"
            >
              <div>
                <p className="font-semibold">{req.email}</p>
                {req.pendingRequests.length > 0 && (
                  <>
                    <p className="text-sm text-gray-600">
                      {req.startDate} → {req.endDate}
                    </p>
                  </>
                )}

              </div>
              <button
                onClick={() => handleApprove(req.id)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Approve Leave
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingRequestsPage;
