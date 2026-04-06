import { useEffect, useState } from 'react';
import { analyticsApi } from '../../services/apiClient';
import { StatCard } from '../../components/Card';

export default function SummaryCards() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await analyticsApi.summary();
        setData(res.data.data);
      } catch (err) {
        setError('Failed to load summary');
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, []);

  if (loading) return <div style={{ height: '120px', background: 'var(--color-gray-5)', animation: 'pulse 2s infinite' }} />;
  if (error) return <div className="form-error">{error}</div>;
  if (!data) return null;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '24px',
      marginBottom: '32px'
    }}>
      <StatCard
        title="TOTAL INCOME"
        value={`$${parseFloat(data.total_income).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        accent="var(--color-income)"
      />
      <StatCard
        title="TOTAL EXPENSE"
        value={`$${parseFloat(data.total_expense).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        accent="var(--color-expense)"
      />
      <StatCard
        title="NET BALANCE"
        value={`$${parseFloat(data.net_balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        accent="var(--color-blue)"
      />
    </div>
  );
}
