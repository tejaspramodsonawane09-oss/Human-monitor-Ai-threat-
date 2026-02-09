/**
 * Mock AI Logic - Simulated alert generation
 * NO real surveillance - predefined/simulated data only
 */

// Predefined alert templates for demo
const ALERT_TEMPLATES = [
  {
    alertType: 'Suspicious Behavior',
    locations: ['Parking Lot B - Sector 3', 'Main Street & 5th Ave', 'Industrial Zone West'],
    explanations: [
      'Individual loitering near restricted zone for 12 minutes',
      'Unusual movement pattern detected around secure perimeter',
      'Repeated circling behavior near access control point',
      'Person observed in restricted area during off-hours',
      'Multiple rapid direction changes suggesting potential evasion',
    ],
    falsePositiveReasons: [
      ['Poor lighting', 'High crowd density', 'Camera angle uncertainty'],
      ['Similar clothing match', 'Reflection interference'],
      ['Weather obstruction', 'Partial occlusion'],
      ['Low resolution feed', 'Motion blur'],
    ],
  },
  {
    alertType: 'Threat Detection',
    locations: ['Airport Terminal 2', 'City Hall Plaza', 'Shopping Center North'],
    explanations: [
      'Unattended package detected for 8+ minutes',
      'Aggressive posture detected in crowd',
      'Vehicle idling in no-parking zone for extended period',
      'Unusual heat signature near critical infrastructure',
      'Perimeter breach attempt detected',
    ],
    falsePositiveReasons: [
      ['Crowd density', 'Occlusion', 'Lighting conditions'],
      ['Normal behavior misinterpreted', 'Angle distortion'],
      ['Construction activity', 'Delivery vehicle'],
      ['Environmental factors', 'Sensor calibration'],
    ],
  },
];

// Random helper with seeded-like variance
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate alerts with randomized but realistic values
function generateAlerts() {
  const alerts = [];
  const count = 8;

  for (let i = 0; i < count; i++) {
    const template = ALERT_TEMPLATES[i % ALERT_TEMPLATES.length];
    const confidenceScore = randomInRange(55, 98);
    const fpRiskLevels = ['Low', 'Medium', 'High'];
    const fpRiskIndex = confidenceScore < 70 ? 2 : confidenceScore < 85 ? 1 : 0;
    const fpLevel = fpRiskLevels[fpRiskIndex];

    const threatLevels = ['Low', 'Medium', 'High'];
    const threatIndex = confidenceScore < 70 ? 0 : confidenceScore < 85 ? 1 : 2;
    const threatLevel = threatLevels[threatIndex];

    const alert = {
      id: `ALT-${String(1000 + i).slice(-4)}`,
      alertType: template.alertType,
      location: randomFrom(template.locations),
      timestamp: new Date(Date.now() - i * 3600000).toISOString(),
      threatLevel,
      confidenceScore,
      explanation: randomFrom(template.explanations),
      falsePositiveRisk: {
        level: fpLevel,
        reasons: randomFrom(template.falsePositiveReasons),
      },
      // For visual evidence simulation
      boundingBox: {
        x: randomInRange(10, 40),
        y: randomInRange(15, 45),
        width: randomInRange(20, 35),
        height: randomInRange(25, 40),
      },
    };

    alerts.push(alert);
  }

  return alerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// In-memory store (refreshes on server restart)
let alerts = generateAlerts();

export function getAlerts() {
  return [...alerts];
}

export function getAlertById(id) {
  return alerts.find((a) => a.id === id) || null;
}
