import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import SummaryCards from './SummaryCards';
import MonthlyChart from './MonthlyChart';
import CategoryChart from './CategoryChart';
import RecentActivity from './RecentActivity';

export default function DashboardPage() {
  const { user } = useAuth();
  const isAnalystOrAdmin = ['analyst', 'admin'].includes(user?.role);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ marginBottom: '8px' }}>Dashboard</h1>
        <p className="text-muted">Overview of your financial activity.</p>
      </div>

      <SummaryCards />

      {isAnalystOrAdmin && (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '24px',
          marginBottom: '24px'
        }}>
          <MonthlyChart />
          <CategoryChart />
        </div>
      )}

      <div style={{ maxWidth: '824px' }}>
        <RecentActivity limit={5} />
      </div>

      <style>{`
        @media (max-width: 640px) {
          .charts-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
