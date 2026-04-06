export default function Card({ children, className = '', accent = null }) {
  const accentStyle = accent ? { borderTopColor: accent, borderTopWidth: '4px' } : {};
  return (
    <div className={`card ${className}`} style={accentStyle}>
      {children}
    </div>
  );
}

export function StatCard({ title, value, subtitle, accent, trend }) {
  const trendColor = trend > 0 ? 'var(--color-income)' : trend < 0 ? 'var(--color-expense)' : 'var(--color-gray-4)';
  return (
    <Card accent={accent}>
      <p className="form-label" style={{ marginBottom: '12px' }}>{title}</p>
      <p style={{ fontSize: 'var(--text-3xl)', fontWeight: 900, lineHeight: 1, letterSpacing: '-1px' }}>
        {value}
      </p>
      {subtitle && (
        <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginTop: '8px' }}>
          {subtitle}
        </p>
      )}
      {trend !== undefined && trend !== null && (
        <p style={{ fontSize: 'var(--text-xs)', fontWeight: 700, marginTop: '8px', color: trendColor }}>
          {trend > 0 ? '▲' : trend < 0 ? '▼' : '—'} {Math.abs(trend)}%
        </p>
      )}
    </Card>
  );
}
