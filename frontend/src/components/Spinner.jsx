export default function Spinner({ size = 24, className = '' }) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        border: `3px solid var(--color-gray)`,
        borderTopColor: 'var(--color-black)',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
        display: 'inline-block',
      }}
    />
  );
}

export function PageSpinner() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      minHeight: '400px',
      flexDirection: 'column',
      gap: '16px',
    }}>
      <Spinner size={40} />
      <p className="text-muted" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Loading…</p>
    </div>
  );
}
