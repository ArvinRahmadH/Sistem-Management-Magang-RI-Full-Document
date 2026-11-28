import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import './AppLayout.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { session, logout } = useSimpkn();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  if (!session) return null;

  const isAdmin = session.role === 'admin';

  const navItems = isAdmin
    ? [
        {
          to: '/admin/dashboard',
          label: 'Dashboard Admin',
          icon: <LayoutDashboard size={18} />,
        },
        {
          to: '/admin/pendaftaran',
          label: 'Pendaftaran Magang',
          icon: <Briefcase size={18} />,
        },
        {
          to: '/admin/pengajuan',
          label: 'Pengajuan Pembatalan',
          icon: <ClipboardList size={18} />,
        },
      ]
    : [
        {
          to: '/mahasiswa/dashboard',
          label: 'Dashboard',
          icon: <LayoutDashboard size={18} />,
        },
        {
          to: '/mahasiswa/pendaftaran',
          label: 'Data Pendaftaran',
          icon: <FileText size={18} />,
        },
      ];

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  const renderSidebarContent = () => (
    <div className="sidebar-inner">
      <div>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <div className="sidebar-brand-name">SIMPKN</div>
            <div className="sidebar-brand-sub">
              {isAdmin ? 'Portal Admin PKN' : 'Portal Mahasiswa'}
            </div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
              }
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-profile">
          <div className="sidebar-avatar">
            <User size={18} />
          </div>
          <div className="sidebar-profile-info">
            <div className="sidebar-profile-name">{session.name}</div>
            <div className="sidebar-profile-meta">
              {isAdmin ? 'Admin PKN' : `NIM: ${session.username}`}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="sidebar-logout-btn"
          onClick={() => {
            setMobileMenuOpen(false);
            setLogoutModalOpen(true);
          }}
        >
          <LogOut size={18} />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="app-sidebar">{renderSidebarContent()}</aside>

      {/* Mobile Topbar */}
      <header className="mobile-header">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Buka menu navigasi"
        >
          <Menu size={22} />
        </button>
        <div className="mobile-header-brand">
          <GraduationCap size={20} color="#0F766E" />
          <span>SIMPKN</span>
        </div>
        <span className="mobile-role-chip">{isAdmin ? 'Admin' : 'Mahasiswa'}</span>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="mobile-drawer">
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu navigasi"
            >
              <X size={20} />
            </button>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="app-main">
        <div className="app-content">{children}</div>
      </main>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        title="Konfirmasi Keluar"
        footer={
          <>
            <Button variant="secondary" onClick={() => setLogoutModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" onClick={handleConfirmLogout}>
              Ya, Keluar
            </Button>
          </>
        }
      >
        <p>Apakah Anda yakin ingin keluar dari sistem SIMPKN?</p>
      </Modal>
    </div>
  );
};
