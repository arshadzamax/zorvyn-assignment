import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { recordsApi } from '../../services/apiClient';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input, { Select } from '../../components/Input';
import { TypeBadge } from '../../components/Badge';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';

export default function RecordsPage() {
  const { user } = useAuth();
  const isAnalystOrAdmin = ['analyst', 'admin'].includes(user?.role);
  const isAdmin = user?.role === 'admin';

  const [records, setRecords] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  
  // Filters
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    search: '',
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState({
    amount: '', type: 'expense', category: '', date: new Date().toISOString().split('T')[0], notes: ''
  });

  useEffect(() => {
    fetchRecords();
  }, [page, filters.type]);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      // Remove empty strings so the backend schema doesn't fail parsing
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      const res = await recordsApi.list({ ...activeFilters, page, limit: 10 });
      setRecords(res.data.data);
      setTotal(res.data.pagination.total);
    } catch (err) {
      toast.error('Failed to load records');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchRecords();
  };

  const handleOpenModal = (record = null) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        amount: record.amount,
        type: record.type,
        category: record.category,
        date: new Date(record.date).toISOString().split('T')[0],
        notes: record.notes || ''
      });
    } else {
      setEditingRecord(null);
      setFormData({ amount: '', type: 'expense', category: '', date: new Date().toISOString().split('T')[0], notes: '' });
    }
    setIsModalOpen(true);
  };

  const handleSaveRecord = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, amount: parseFloat(formData.amount) };
      
      if (editingRecord) {
        await recordsApi.update(editingRecord.id, payload);
        toast.success('Record updated');
      } else {
        await recordsApi.create(payload);
        toast.success('Record created');
      }
      
      setIsModalOpen(false);
      fetchRecords();
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.message || 'Failed to save record';
      toast.error(msg);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await recordsApi.delete(id);
      toast.success('Record deleted');
      fetchRecords();
    } catch (err) {
      toast.error('Failed to delete record');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ marginBottom: '8px' }}>Financial Records</h1>
          <p className="text-muted">Manage your income and expenses.</p>
        </div>
        
        {isAnalystOrAdmin && (
          <Button variant="primary" onClick={() => handleOpenModal()}>
            + New Record
          </Button>
        )}
      </div>

      <Card className="mb-6" style={{ marginBottom: '24px' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 200px' }}>
            <Input 
              label="Search" 
              id="search"
              placeholder="Search category or notes..." 
              value={filters.search} 
              onChange={e => setFilters({...filters, search: e.target.value})} 
            />
          </div>
          <div style={{ flex: '0 0 150px' }}>
            <Select 
              label="Type" 
              id="filter-type"
              value={filters.type} 
              onChange={e => { setFilters({...filters, type: e.target.value}); setPage(1); }}
            >
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Select>
          </div>
          <Button type="submit" variant="secondary">Filter</Button>
        </form>
      </Card>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Category</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              {isAdmin && <th>User</th>}
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={isAdmin ? 6 : 5} style={{ textAlign: 'center', padding: '32px' }}>Loading...</td></tr>
            ) : records.length === 0 ? (
              <tr><td colSpan={isAdmin ? 6 : 5} style={{ textAlign: 'center', padding: '32px' }}>No records found.</td></tr>
            ) : (
              records.map(record => (
                <tr key={record.id}>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td><TypeBadge type={record.type} /></td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{record.category}</span>
                    {record.notes && <div className="text-muted" style={{ fontSize: '11px', marginTop: '4px' }}>{record.notes}</div>}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: record.type === 'income' ? 'var(--color-income)' : 'var(--color-black)' }}>
                    ${parseFloat(record.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  {isAdmin && <td>{record.user_name}</td>}
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                       {/* Users can edit their own, admins can edit all */}
                      {(isAnalystOrAdmin && (isAdmin || record.user_id === user.id)) && (
                        <Button variant="ghost" size="sm" onClick={() => handleOpenModal(record)}>Edit</Button>
                      )}
                      {isAdmin && (
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(record.id)} style={{ color: 'var(--color-red)' }}>Delete</Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
        <p className="text-muted" style={{ fontSize: '12px', fontWeight: 600 }}>
          Showing {records.length} of {total} records
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
          <Button variant="secondary" size="sm" disabled={records.length < 10} onClick={() => setPage(p => p + 1)}>Next</Button>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingRecord ? 'EDIT RECORD' : 'NEW RECORD'}
      >
        <form id="record-form" onSubmit={handleSaveRecord} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Select label="Type" id="type" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} required>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </Select>
            <Input label="Amount" id="amount" type="number" step="0.01" min="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input label="Category" id="category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} placeholder="e.g. Groceries" required />
            <Input label="Date" id="date" type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
          </div>
          <div className="form-group">
            <label htmlFor="notes" className="form-label">Notes (Optional)</label>
            <textarea
              id="notes"
              className="form-input"
              rows={3}
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Save Record</Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
