import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill all fields');
      return;
    }

    setIsLoading(true);
    try {
      await register(formData);
      toast.success('Registration successful');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const errorMsg = err.response?.data?.errors?.[0]?.message || err.response?.data?.message || 'Registration failed';
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-gray-5)' }}>
      {/* Right side: form */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '32px'
      }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            width: '100%', 
            maxWidth: '400px', 
            background: 'var(--color-white)',
            border: 'var(--border-width) solid var(--color-black)',
            padding: '48px 32px'
          }}
        >
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '8px', letterSpacing: '-1px' }}>REGISTER</h2>
            <p className="text-muted" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
              Join the system.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Input
              label="Full Name"
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />

            <Input
              label="Email Address"
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
            />
            
            <Input
              label="Password"
              id="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              required
            />

            <Button type="submit" variant="primary" loading={isLoading} style={{ marginTop: '12px' }}>
              Create Account ➔
            </Button>
          </form>

          <div style={{ marginTop: '24px', textAlign: 'center', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-gray-4)' }}>
            ALREADY REGISTERED? <Link to="/login" style={{ color: 'var(--color-blue)', marginLeft: '4px' }}>LOG IN NOW</Link>
          </div>
        </motion.div>
      </div>

      {/* Left (visually on right) side: decorative */}
      <div style={{ 
        flex: 1, 
        background: 'var(--color-black)', 
        position: 'relative',
        display: 'none',
      }} className="auth-decorative">
        <div style={{
          position: 'absolute', bottom: '30%', right: '20%',
          width: '150px', height: '150px', border: '16px solid var(--color-yellow)',
        }} />
        <div style={{
          position: 'absolute', top: '20%', left: '20%',
          width: '200px', height: '60px', background: 'var(--color-red)'
        }} />
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .auth-decorative { display: block !important; }
        }
      `}</style>
    </div>
  );
}
