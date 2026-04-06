import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { analyticsApi } from '../../services/apiClient';
import Card from '../../components/Card';

export default function MonthlyChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTrends() {
      try {
        const res = await analyticsApi.monthly();
        // Transform for recharts if needed (string parsing to numbers, etc.)
        const formatted = res.data.data.map(d => ({
          month: d.month,
          Income: parseFloat(d.income),
          Expense: parseFloat(d.expense)
        }));
        setData(formatted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchTrends();
  }, []);

  if (loading) return <Card><div style={{ height: '300px', background: 'var(--color-gray-5)', animation: 'pulse 2s infinite' }} /></Card>;

  return (
    <Card>
      <h3 style={{ fontSize: 'var(--text-lg)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '24px' }}>
        MONTHLY TRENDS (LAST 12 MONTHS)
      </h3>
      {data.length === 0 ? (
        <p className="text-muted" style={{ textAlign: 'center', padding: '40px 0' }}>No data available for this period.</p>
      ) : (
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-gray-2)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--color-black)', fontFamily: 'var(--font-primary)', fontWeight: 600 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--color-black)', fontFamily: 'var(--font-primary)' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
              <Tooltip 
                cursor={{ fill: 'var(--color-gray-5)' }}
                contentStyle={{ 
                  borderRadius: 0, 
                  border: '2px solid var(--color-black)',
                  fontFamily: 'var(--font-primary)',
                  fontWeight: 700,
                  boxShadow: 'none'
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px', fontFamily: 'var(--font-primary)', fontSize: '12px', fontWeight: 700 }} />
              <Bar dataKey="Income" fill="var(--color-income)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Expense" fill="var(--color-expense)" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
