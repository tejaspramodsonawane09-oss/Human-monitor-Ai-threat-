/**
 * Explain-Alert AI - Backend Server
 * Express API for mock AI alerts, audit log, and decision handling
 */

import express from 'express';
import cors from 'cors';
import { getAlerts, getAlertById } from './mockAI.js';
import { getAuditLog, addAuditEntry } from './auditLog.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ============ ALERTS API ============

// Get all AI-generated alerts
app.get('/api/alerts', (req, res) => {
  try {
    const alerts = getAlerts();
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch alerts' });
  }
});

// Get single alert by ID
app.get('/api/alerts/:id', (req, res) => {
  try {
    const alert = getAlertById(req.params.id);
    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }
    res.json(alert);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch alert' });
  }
});

// ============ DECISION API (Human-in-the-Loop) ============

app.post('/api/alerts/:id/decision', (req, res) => {
  try {
    const { id } = req.params;
    const { decision, officerId } = req.body;

    if (!['accept', 'reject', 'escalate'].includes(decision)) {
      return res.status(400).json({ error: 'Invalid decision type' });
    }

    const alert = getAlertById(id);
    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    // Add to audit log
    addAuditEntry({
      alertId: id,
      alertType: alert.alertType,
      location: alert.location,
      decision,
      officerId: officerId || 'OFF-001',
      timestamp: new Date().toISOString(),
      confidenceScore: alert.confidenceScore,
      explanation: alert.explanation,
    });

    res.json({
      success: true,
      message: `Alert ${id} ${decision}d successfully`,
      auditId: Date.now(),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to record decision' });
  }
});

// ============ AUDIT LOG API ============

app.get('/api/audit', (req, res) => {
  try {
    const log = getAuditLog();
    res.json(log);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch audit log' });
  }
});

// ============ STATS API (for Trust & Fairness Dashboard) ============

app.get('/api/stats', (req, res) => {
  try {
    const alerts = getAlerts();
    const auditLog = getAuditLog();

    const stats = {
      totalAlerts: alerts.length,
      byThreatLevel: {
        low: alerts.filter((a) => a.threatLevel === 'Low').length,
        medium: alerts.filter((a) => a.threatLevel === 'Medium').length,
        high: alerts.filter((a) => a.threatLevel === 'High').length,
      },
      byFalsePositiveRisk: {
        low: alerts.filter((a) => a.falsePositiveRisk.level === 'Low').length,
        medium: alerts.filter((a) => a.falsePositiveRisk.level === 'Medium').length,
        high: alerts.filter((a) => a.falsePositiveRisk.level === 'High').length,
      },
      decisions: {
        accepted: auditLog.filter((e) => e.decision === 'accept').length,
        rejected: auditLog.filter((e) => e.decision === 'reject').length,
        escalated: auditLog.filter((e) => e.decision === 'escalate').length,
      },
      avgConfidence:
        alerts.reduce((sum, a) => sum + a.confidenceScore, 0) / alerts.length || 0,
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`\n🛡️  Alert AI Server running at http://localhost:${PORT}`);
  console.log(`   API endpoints: /api/alerts, /api/audit, /api/stats\n`);
});
