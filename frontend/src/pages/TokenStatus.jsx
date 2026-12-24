import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

const api = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

const statusColors = {
  waiting: 'bg-amber-100 text-amber-700',
  active:  'bg-green-100 text-green-700',
  done:    'bg-blue-100 text-blue-700',
  skipped: 'bg-red-100 text-red-700',
};

const statusLabel = {
  waiting: '⏳ Waiting',
  active:  '📢 Now Being Called!',
  done:    '✅ Served',
  skipped: '⏭ Skipped',
};

export default function TokenStatus() {
  const [params]      = useSearchParams();
  const [tokenNumber, setTokenNumber] = useState(params.get('tokenNumber') || '');
  const [deptId, setDeptId]           = useState(params.get('deptId') || '');
  const [result, setResult]           = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [lastFetched, setLastFetched] = useState(null);

  // Auto-fetch if query params are present
  useEffect(() => {
    if (params.get('tokenNumber') && params.get('deptId')) {
      fetchStatus(params.get('tokenNumber'), params.get('deptId'));
    }
  }, []);

  // Auto-refresh every 30s if token is waiting or active
  useEffect(() => {
    if (!result || (result.status !== 'waiting' && result.status !== 'active')) return;
    const id = setInterval(() => fetchStatus(tokenNumber, deptId), 30000);
    return () => clearInterval(id);
  }, [result]);

  async function fetchStatus(tn, di) {
    if (!tn || !di) { setError('Please enter token number and department ID.'); return; }
    setLoading(true); setError('');
    try {
      const res = await axios.get(`${api}/api/token/status`, { params: { tokenNumber: tn, deptId: di } });
      setResult(res.data);
      setLastFetched(new Date());
    } catch {
      setError('Token not found. Please check your token number.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white py-10 px-4">
      <div className="max-w-md mx-auto">

        <div className="mb-6">
          <a href="/patient" className="text-primary text-sm underline">← Back to Booking</a>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-bold text-primary mb-1">🔍 Check Token Status</h1>
          <p className="text-sm text-gray-500 mb-5">Enter your token details to see your live position in queue.</p>

          <div className="space-y-3">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Token Number</label>
              <input
                className="w-full border rounded-lg p-3 text-center text-xl font-bold tracking-widest focus:ring-2 focus:ring-primary outline-none"
                placeholder="e.g. 42"
                value={tokenNumber}
                onChange={e => setTokenNumber(e.target.value)}
                type="number"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Department ID</label>
              <input
                className="w-full border rounded-lg p-3 text-sm font-mono focus:ring-2 focus:ring-primary outline-none"
                placeholder="Paste deptId from your token slip"
                value={deptId}
                onChange={e => setDeptId(e.target.value)}
              />
              <p className="text-xs text-gray-400 mt-1">This is auto-filled when you scan the QR code on your token slip.</p>
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <button
              onClick={() => fetchStatus(tokenNumber, deptId)}
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded-lg font-medium disabled:opacity-60"
            >{loading ? 'Checking…' : 'Check Status'}</button>
          </div>

          {result && (
            <div className="mt-6 space-y-4">
              <div className="border-t pt-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-xs text-gray-400 uppercase">Token</div>
                    <div className="text-5xl font-extrabold text-primary">{result.tokenNumber}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[result.status]}`}>
                    {statusLabel[result.status]}
                  </span>
                </div>

                <div className="text-sm text-gray-600 mb-1">
                  Patient: <span className="font-medium">{result.patientName}</span>
                </div>
                <div className="text-sm text-gray-600 mb-1">
                  Department: <span className="font-medium">{result.deptName}</span>
                </div>
                {result.priority !== 'normal' && (
                  <div className="text-sm text-gray-600 mb-1">
                    Priority: <span className={`font-medium capitalize ${result.priority === 'emergency' ? 'text-red-600' : 'text-amber-600'}`}>
                      {result.priority}
                    </span>
                  </div>
                )}
              </div>

              {result.status === 'waiting' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-teal-50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">{result.positionAhead}</div>
                    <div className="text-xs text-gray-500 mt-1">People ahead</div>
                  </div>
                  <div className="bg-amber-50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-amber-600">~{result.etaMinutes}</div>
                    <div className="text-xs text-gray-500 mt-1">Min. wait</div>
                  </div>
                </div>
              )}

              {result.status === 'active' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="text-green-700 font-bold text-lg">🔔 Your turn now!</div>
                  {result.assignedCounter && (
                    <div className="text-green-600 text-sm mt-1">Proceed to <strong>{result.assignedCounter}</strong></div>
                  )}
                </div>
              )}

              {lastFetched && result.status !== 'done' && result.status !== 'skipped' && (
                <div className="text-xs text-gray-400 text-right">
                  Last updated: {lastFetched.toLocaleTimeString()} · auto-refreshes every 30s
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
