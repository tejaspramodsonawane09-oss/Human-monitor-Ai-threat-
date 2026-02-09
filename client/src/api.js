/**
 * API client for Explain-Alert AI backend
 */

const BASE = '/api';

export async function fetchAlerts() {
  const res = await fetch(`${BASE}/alerts`);
  if (!res.ok) throw new Error('Failed to fetch alerts');
  return res.json();
}

export async function fetchAlertById(id) {
  const res = await fetch(`${BASE}/alerts/${id}`);
  if (!res.ok) throw new Error('Alert not found');
  return res.json();
}

export async function submitDecision(alertId, decision, officerId = 'OFF-001') {
  const res = await fetch(`${BASE}/alerts/${alertId}/decision`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ decision, officerId }),
  });
  if (!res.ok) throw new Error('Failed to submit decision');
  return res.json();
}

export async function fetchAuditLog() {
  const res = await fetch(`${BASE}/audit`);
  if (!res.ok) throw new Error('Failed to fetch audit log');
  return res.json();
}

export async function fetchStats() {
  const res = await fetch(`${BASE}/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}
