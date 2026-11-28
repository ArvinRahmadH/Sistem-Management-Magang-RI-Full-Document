import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, RotateCcw } from 'lucide-react';
import { useSimpkn } from '../context/SimpknContext';
import { DEMO_ACCOUNTS } from '../data/demoData';
import { Alert } from '../components/ui/Alert';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const { login, resetDemoData } = useSimpkn();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUsernameError('');
    setPasswordError('');
    setFormError('');

    let hasError = false;
    if (!username.trim()) {
      setUsernameError('Username atau NIM wajib diisi.');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Password wajib diisi.');
      hasError = true;
    }
    if (hasError) return;

    const result = login(username, password);
    if (!result.ok || !result.session) {
      setFormError(result.error || 'Username atau password tidak sesuai.');
      return;
    }

    if (result.session.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else {
      navigate('/mahasiswa/dashboard', { replace: true });
    }
  };

  const handleFillDemoAccount = (demoUsername: string, demoPassword: string) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setUsernameError('');
    setPasswordError('');
    setFormError('');
  };

  const handleResetDemo = () => {
    resetDemoData();
    setResetMessage('Data demo berhasil dikembalikan ke kondisi awal.');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-brand">
          <div className="login-logo">
            <GraduationCap size={28} />
          </div>
          <div>
            <h1 className="login-title">SIMPKN</h1>
            <p className="login-subtitle">
              Sistem Informasi Manajemen Praktik Kerja Nyata
            </p>
          </div>
        </div>

        <Card>
          <div className="stack-lg">
            <div className="stack-sm">
              <h2 className="text-h2">Login</h2>
              <p className="text-body" style={{ color: 'var(--color-text-secondary)' }}>
                Masuk menggunakan akun demo mahasiswa atau admin untuk mengakses prototipe SIMPKN.
              </p>
            </div>

            {formError && <Alert variant="error">{formError}</Alert>}
            {resetMessage && <Alert variant="success">{resetMessage}</Alert>}

            <form onSubmit={handleSubmit} noValidate className="stack-md">
              <Input
                label="Username atau NIM"
                name="username"
                placeholder="Masukkan NIM atau username admin"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (usernameError) setUsernameError('');
                  if (formError) setFormError('');
                }}
                error={usernameError}
                required
                autoComplete="username"
              />

              <Input
                label="Password"
                name="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                  if (formError) setFormError('');
                }}
                error={passwordError}
                showPasswordToggle
                required
                autoComplete="current-password"
              />

              <Button type="submit" variant="primary" fullWidth>
                Masuk
              </Button>
            </form>
          </div>
        </Card>

        <Card padding="compact" className="demo-card">
          <div className="stack-md">
            <div className="demo-card-header">
              <div>
                <h3 className="text-label" style={{ fontWeight: 600 }}>
                  Akun Demo Prototipe
                </h3>
                <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                  Pilih salah satu akun di bawah ini untuk mengisi form login secara cepat.
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={handleResetDemo}
                icon={<RotateCcw size={15} />}
                className="demo-reset-btn"
              >
                Reset Data Demo
              </Button>
            </div>

            <div className="demo-account-list">
              {DEMO_ACCOUNTS.map((acc) => (
                <div key={acc.id} className="demo-account-item">
                  <div className="demo-account-info">
                    <div className="demo-account-role">{acc.roleLabel}</div>
                    <div className="demo-account-creds">
                      <span>
                        Username/NIM: <code>{acc.username}</code>
                      </span>
                      <span>
                        Password: <code>{acc.password}</code>
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => handleFillDemoAccount(acc.username, acc.password)}
                    className="demo-fill-btn"
                  >
                    Gunakan Akun
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
