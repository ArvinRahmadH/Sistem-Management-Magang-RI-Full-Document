import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SimpknProvider, useSimpkn } from './context/SimpknContext';
import { UserRole } from './types';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { MahasiswaDashboardPage } from './pages/mahasiswa/MahasiswaDashboardPage';
import { DataPendaftaranPage } from './pages/mahasiswa/DataPendaftaranPage';
import { DetailPendaftaranPage } from './pages/mahasiswa/DetailPendaftaranPage';
import { FormPendaftaranMahasiswaPage } from './pages/mahasiswa/FormPendaftaranMahasiswaPage';
import { AjukanPembatalanPage } from './pages/mahasiswa/AjukanPembatalanPage';
import { DetailPengajuanMahasiswaPage } from './pages/mahasiswa/DetailPengajuanMahasiswaPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { DaftarPendaftaranAdminPage } from './pages/admin/DaftarPendaftaranAdminPage';
import { DetailPendaftaranAdminPage } from './pages/admin/DetailPendaftaranAdminPage';
import { FormPendaftaranAdminPage } from './pages/admin/FormPendaftaranAdminPage';
import { DaftarPengajuanAdminPage } from './pages/admin/DaftarPengajuanAdminPage';
import { DetailPengajuanAdminPage } from './pages/admin/DetailPengajuanAdminPage';

const RequireRole: React.FC<{ role: UserRole; children: React.ReactNode }> = ({
  role,
  children,
}) => {
  const { session } = useSimpkn();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (session.role !== role) {
    const home = session.role === 'admin' ? '/admin/dashboard' : '/mahasiswa/dashboard';
    return <Navigate to={home} replace />;
  }

  return <AppLayout>{children}</AppLayout>;
};

const PublicOnlyLogin: React.FC = () => {
  const { session } = useSimpkn();
  if (session) {
    const home = session.role === 'admin' ? '/admin/dashboard' : '/mahasiswa/dashboard';
    return <Navigate to={home} replace />;
  }
  return <LoginPage />;
};

const RootRedirect: React.FC = () => {
  const { session } = useSimpkn();
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  return (
    <Navigate
      to={session.role === 'admin' ? '/admin/dashboard' : '/mahasiswa/dashboard'}
      replace
    />
  );
};

export const App: React.FC = () => {
  return (
    <SimpknProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<PublicOnlyLogin />} />

          {/* Mahasiswa Routes */}
          <Route
            path="/mahasiswa/dashboard"
            element={
              <RequireRole role="mahasiswa">
                <MahasiswaDashboardPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pendaftaran"
            element={
              <RequireRole role="mahasiswa">
                <DataPendaftaranPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pendaftaran/buat"
            element={
              <RequireRole role="mahasiswa">
                <FormPendaftaranMahasiswaPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pendaftaran/detail"
            element={
              <RequireRole role="mahasiswa">
                <DetailPendaftaranPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pendaftaran/ajukan"
            element={
              <RequireRole role="mahasiswa">
                <AjukanPembatalanPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pendaftaran/:registrationId"
            element={
              <RequireRole role="mahasiswa">
                <DetailPendaftaranPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pendaftaran/:registrationId/edit"
            element={
              <RequireRole role="mahasiswa">
                <FormPendaftaranMahasiswaPage />
              </RequireRole>
            }
          />
          <Route
            path="/mahasiswa/pengajuan/:requestId"
            element={
              <RequireRole role="mahasiswa">
                <DetailPengajuanMahasiswaPage />
              </RequireRole>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <RequireRole role="admin">
                <AdminDashboardPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pendaftaran"
            element={
              <RequireRole role="admin">
                <DaftarPendaftaranAdminPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pendaftaran/buat"
            element={
              <RequireRole role="admin">
                <FormPendaftaranAdminPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pendaftaran/:registrationId"
            element={
              <RequireRole role="admin">
                <DetailPendaftaranAdminPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pendaftaran/:registrationId/edit"
            element={
              <RequireRole role="admin">
                <FormPendaftaranAdminPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pengajuan"
            element={
              <RequireRole role="admin">
                <DaftarPengajuanAdminPage />
              </RequireRole>
            }
          />
          <Route
            path="/admin/pengajuan/:requestId"
            element={
              <RequireRole role="admin">
                <DetailPengajuanAdminPage />
              </RequireRole>
            }
          />

          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<RootRedirect />} />
        </Routes>
      </BrowserRouter>
    </SimpknProvider>
  );
};

export default App;
