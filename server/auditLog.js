/**
 * Audit Log - Stores human decisions for accountability
 * In-memory storage (persists during server session)
 */

let auditEntries = [];

export function getAuditLog() {
  return [...auditEntries].reverse();
}

export function addAuditEntry(entry) {
  auditEntries.push({
    id: `AUD-${Date.now()}`,
    ...entry,
  });
}
