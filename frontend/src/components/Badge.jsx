export default function Badge({ children, variant = 'viewer' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

export function RoleBadge({ role }) {
  const labels = { admin: 'Admin', analyst: 'Analyst', viewer: 'Viewer' };
  return <Badge variant={role}>{labels[role] || role}</Badge>;
}

export function TypeBadge({ type }) {
  return <Badge variant={type}>{type}</Badge>;
}

export function StatusBadge({ isActive }) {
  return <Badge variant={isActive ? 'active' : 'inactive'}>{isActive ? 'Active' : 'Inactive'}</Badge>;
}
