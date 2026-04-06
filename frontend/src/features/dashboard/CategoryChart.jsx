import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { analyticsApi } from '../../services/apiClient';
import Card from '../../components/Card';

const COLORS = ['#0000FF', '#FF0000', '#FFD700', '#00AA00', '#000000', '#999999', '#666666'];

export default function CategoryChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await analyticsApi.categories('expense'); // Default to expenses for pie
        const formatted = res.data.data.map(d => ({
          name: d.category,
          value: parseFloat(d.total)
        }));
        setData(formatted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  if (loading) return <Card><div style={{ height: '300px', background: 'var(--color-gray-5)', animation: 'pulse 2s infinite' }} /></Card>;

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: 'var(--text-lg)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          EXPENSES BY CATEGORY
        </h3>
      </div>
      
      {data.length === 0 ? (
        <p className="text-muted" style={{ textAlign: 'center', padding: '40px 0' }}>No expense data available.</p>
      ) : (
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={0}
                dataKey="value"
                stroke="var(--color-white)"
                strokeWidth={2}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: 0, 
                  border: '2px solid var(--color-black)',
                  fontFamily: 'var(--font-primary)',
                  fontWeight: 700,
                }}
                formatter={(value) => `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              />
              <Legend 
                layout="vertical" 
                verticalAlign="middle" 
                align="right"
                wrapperStyle={{ fontFamily: 'var(--font-primary)', fontSize: '12px', fontWeight: 600 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
