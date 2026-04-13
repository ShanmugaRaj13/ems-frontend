// ── API Base ─────────────────────────────────────────────────
export const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080';

// ── Enumerations ─────────────────────────────────────────────
export const DEPARTMENTS = [
  'Engineering','Product','Design','Marketing',
  'Sales','HR','Finance','Operations','Legal',
];

export const JOB_TITLES = [
  'Software Engineer','Senior Software Engineer','Tech Lead',
  'Engineering Manager','Product Manager','UX Designer',
  'UI Designer','Data Analyst','DevOps Engineer',
  'QA Engineer','Marketing Specialist','HR Manager',
  'Finance Analyst','Operations Manager','Sales Executive',
];

export const STATUSES = ['Active', 'Inactive', 'On Leave'];

export const ROLES = { ADMIN: 'ADMIN', USER: 'USER' };

export const PAGE_SIZES = [5, 10, 25, 50];
export const DEFAULT_PAGE = 10;

// ── Avatar colour palette ─────────────────────────────────────
export const AV_COLORS = [
  { bg:'#eef2ff', tx:'#4f46e5' },
  { bg:'#d1fae5', tx:'#059669' },
  { bg:'#fef3c7', tx:'#d97706' },
  { bg:'#fee2e2', tx:'#dc2626' },
  { bg:'#e0f2fe', tx:'#0284c7' },
  { bg:'#f3e8ff', tx:'#7c3aed' },
  { bg:'#fce7f3', tx:'#db2777' },
  { bg:'#dcfce7', tx:'#16a34a' },
];
