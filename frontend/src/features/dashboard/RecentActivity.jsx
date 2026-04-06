import { useEffect, useState } from 'react';
import { analyticsApi } from '../../services/apiClient';
import Card from '../../components/Card';
import { TypeBadge } from '../../components/Badge';

export default function RecentActivity({ limit = 5 }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecent() {
      try {
        const res = await analyticsApi.recent(limit);
        setRecords(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchRecent();
  }, [limit]);

  if (loading) return <Card><div style={{ height: '200px', background: 'var(--color-gray-5)', animation: 'pulse 2s infinite' }} /></Card>;

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: 'var(--text-lg)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>RECENT ACTIVITY</h3>
      </div>
      
      {records.length === 0 ? (
        <p className="text-muted" style={{ padding: '24px 0', textAlign: 'center' }}>No recent records found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {records.map(r => (
            <div key={r.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '12px 0',
              borderBottom: '1px solid var(--color-gray)'
            }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{r.category}</p>
                <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '4px' }}>
                  {new Date(r.date).toLocaleDateString()}
                  {r.user_name && ` • ${r.user_name}`}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ 
                  fontWeight: 900, 
                  fontSize: 'var(--text-lg)',
                  color: r.type === 'income' ? 'var(--color-income)' : 'var(--color-black)'
                }}>
                  {r.type === 'income' ? '+' : '-'}${parseFloat(r.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <div style={{ marginTop: '4px' }}>
                  <TypeBadge type={r.type} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
