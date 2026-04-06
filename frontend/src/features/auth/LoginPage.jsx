import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    setIsLoading(true);
    try {
      await login({ email, password });
      toast.success('Logged in successfully');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-gray-5)' }}>
      {/* Left side: decorative */}
      <div style={{ 
        flex: 1, 
        background: 'var(--color-black)', 
        position: 'relative',
        display: 'none',
      }} className="auth-decorative">
        <div style={{
          position: 'absolute', top: '10%', left: '10%',
          width: '120px', height: '120px', background: 'var(--color-red)'
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', right: '15%',
          width: '80px', height: '80px', background: 'var(--color-blue)',
          borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '30%',
          width: '200px', height: '40px', background: 'var(--color-yellow)'
        }} />
        <div style={{ padding: '64px', color: 'var(--color-white)', position: 'absolute', bottom: 0 }}>
          <h1 style={{ fontSize: '48px', lineHeight: 1, marginBottom: '24px' }}>
            FINANCE<br/>DASHBOARD
          </h1>
          <p style={{ fontSize: '18px', maxWidth: '400px', opacity: 0.8 }}>
            A pure, functional approach to managing your financial health. Data, clarity, control.
          </p>
        </div>
      </div>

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
            <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '8px', letterSpacing: '-1px' }}>LOG IN</h2>
            <p className="text-muted" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
              Access your financial headquarters.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Input
              label="Email Address"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
            />
            
            <Input
              label="Password"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <Button type="submit" variant="primary" loading={isLoading} style={{ marginTop: '12px' }}>
              Sign In ➔
            </Button>
          </form>

          <div style={{ marginTop: '24px', textAlign: 'center', fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-gray-4)' }}>
            NEW HERE? <Link to="/register" style={{ color: 'var(--color-blue)', marginLeft: '4px' }}>CREATE AN ACCOUNT</Link>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .auth-decorative { display: block !important; }
        }
      `}</style>
    </div>
  );
}
