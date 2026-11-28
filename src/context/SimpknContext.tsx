import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  AuthSession,
  CancellationRequest,
  Registration,
  RegistrationStatus,
  SimpknStoreData,
  Student,
} from '../types';
import { DEMO_ACCOUNTS, INITIAL_SIMPKN_DATA } from '../data/demoData';

const STORAGE_DATA_KEY = 'simpkn_prototype_data_v1';
const STORAGE_SESSION_KEY = 'simpkn_prototype_session_v1';

interface RegistrationInput {
  studentId: string;
  institutionName: string;
  institutionAddress: string;
  internshipPeriod: string;
  supervisorName: string;
  initialStatus?: RegistrationStatus;
}

interface UpdateRegistrationInput {
  registrationId: string;
  institutionName: string;
  institutionAddress: string;
  internshipPeriod: string;
  supervisorName: string;
  registrationStatus?: RegistrationStatus;
}

interface SimpknContextValue {
  session: AuthSession | null;
  data: SimpknStoreData;
  isLoading: boolean;
  login: (usernameOrNim: string, password: string) => { ok: boolean; error?: string; session?: AuthSession };
  logout: () => void;
  resetDemoData: () => void;
  getStudentById: (studentId: string) => Student | undefined;
  getRegistrationsByStudentId: (studentId: string) => Registration[];
  getRegistrationByStudentId: (studentId: string) => Registration | undefined;
  getRegistrationById: (registrationId: string) => Registration | undefined;
  getRequestsByStudentId: (studentId: string) => CancellationRequest[];
  getRequestById: (requestId: string) => CancellationRequest | undefined;
  createRegistration: (
    params: RegistrationInput
  ) => { ok: boolean; registration?: Registration; error?: string };
  updateRegistration: (
    params: UpdateRegistrationInput
  ) => { ok: boolean; registration?: Registration; error?: string };
  deleteRegistration: (registrationId: string) => { ok: boolean; error?: string };
  reviewRegistration: (params: {
    registrationId: string;
    decision: 'accepted' | 'rejected';
  }) => { ok: boolean; error?: string };
  submitCancellationRequest: (params: {
    registrationId: string;
    studentId: string;
    reason: string;
  }) => { ok: boolean; request?: CancellationRequest; error?: string };
  reviewCancellationRequest: (params: {
    requestId: string;
    decision: 'approved' | 'rejected';
    adminNote: string;
  }) => { ok: boolean; error?: string };
}

const SimpknContext = createContext<SimpknContextValue | undefined>(undefined);

function getNextId(prefix: string, existingIds: string[]): string {
  const maxNum = existingIds.reduce((max, id) => {
    const match = id.match(/(\d+)$/);
    const num = match ? parseInt(match[1], 10) : 0;
    return num > max ? num : max;
  }, 0);
  return `${prefix}-${String(maxNum + 1).padStart(3, '0')}`;
}

function loadStoredData(): SimpknStoreData {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(INITIAL_SIMPKN_DATA));
      return INITIAL_SIMPKN_DATA;
    }
    const parsed = JSON.parse(raw) as SimpknStoreData;
    if (
      Array.isArray(parsed.students) &&
      Array.isArray(parsed.registrations) &&
      Array.isArray(parsed.cancellationRequests)
    ) {
      return parsed;
    }
  } catch {
    // Fallback to initial data if corrupted
  }
  localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(INITIAL_SIMPKN_DATA));
  return INITIAL_SIMPKN_DATA;
}

function loadStoredSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed && parsed.userId && parsed.role) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export const SimpknProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SimpknStoreData>(() => loadStoredData());
  const [session, setSession] = useState<AuthSession | null>(() => loadStoredSession());
  const [isLoading] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  useEffect(() => {
    try {
      if (session) {
        localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(STORAGE_SESSION_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [session]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_DATA_KEY && e.newValue) {
        try {
          setData(JSON.parse(e.newValue) as SimpknStoreData);
        } catch {
          // Ignore invalid JSON
        }
      }
      if (e.key === STORAGE_SESSION_KEY) {
        try {
          setSession(e.newValue ? (JSON.parse(e.newValue) as AuthSession) : null);
        } catch {
          setSession(null);
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const login = useCallback((usernameOrNim: string, password: string) => {
    const normalizedInput = usernameOrNim.trim().toLowerCase();
    const account = DEMO_ACCOUNTS.find(
      (acc) =>
        (acc.username.toLowerCase() === normalizedInput ||
          acc.aliases?.some((alias) => alias.toLowerCase() === normalizedInput)) &&
        acc.password === password
    );

    if (!account) {
      return {
        ok: false,
        error: 'Username atau password tidak sesuai.',
      };
    }

    const newSession: AuthSession = {
      userId: account.id,
      username: account.username,
      name: account.name,
      role: account.role,
      roleLabel: account.roleLabel,
      student_id: account.student_id,
    };
    setSession(newSession);
    return { ok: true, session: newSession };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(INITIAL_SIMPKN_DATA));
    setData(INITIAL_SIMPKN_DATA);
  }, []);

  const getStudentById = useCallback(
    (studentId: string) => data.students.find((s) => s.student_id === studentId),
    [data.students]
  );

  const getRegistrationsByStudentId = useCallback(
    (studentId: string) =>
      data.registrations
        .filter((r) => r.student_id === studentId)
        .sort((a, b) => new Date(b.registered_at).getTime() - new Date(a.registered_at).getTime()),
    [data.registrations]
  );

  const getRegistrationByStudentId = useCallback(
    (studentId: string) => getRegistrationsByStudentId(studentId)[0],
    [getRegistrationsByStudentId]
  );

  const getRegistrationById = useCallback(
    (registrationId: string) => data.registrations.find((r) => r.registration_id === registrationId),
    [data.registrations]
  );

  const getRequestsByStudentId = useCallback(
    (studentId: string) =>
      data.cancellationRequests
        .filter((req) => req.student_id === studentId)
        .sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime()),
    [data.cancellationRequests]
  );

  const getRequestById = useCallback(
    (requestId: string) => data.cancellationRequests.find((req) => req.request_id === requestId),
    [data.cancellationRequests]
  );

  const createRegistration = useCallback(
    ({
      studentId,
      institutionName,
      institutionAddress,
      internshipPeriod,
      supervisorName,
      initialStatus,
    }: RegistrationInput) => {
      if (!institutionName.trim()) {
        return { ok: false, error: 'Nama instansi tempat magang wajib diisi.' };
      }
      if (!institutionAddress.trim()) {
        return { ok: false, error: 'Alamat instansi wajib diisi.' };
      }
      if (!internshipPeriod.trim()) {
        return { ok: false, error: 'Periode magang wajib diisi.' };
      }

      const studentExists = data.students.some((s) => s.student_id === studentId);
      if (!studentExists) {
        return { ok: false, error: 'Data mahasiswa tidak ditemukan.' };
      }

      const newRegistration: Registration = {
        registration_id: getNextId(
          'REG-2026',
          data.registrations.map((r) => r.registration_id)
        ),
        student_id: studentId,
        institution_name: institutionName.trim(),
        institution_address: institutionAddress.trim(),
        internship_period: internshipPeriod.trim(),
        supervisor_name: supervisorName.trim() || 'Belum ditentukan',
        registered_at: new Date().toISOString(),
        registration_status:
          session?.role === 'admin' && initialStatus ? initialStatus : 'pending',
      };

      setData((prev) => ({
        ...prev,
        registrations: [newRegistration, ...prev.registrations],
      }));

      return { ok: true, registration: newRegistration };
    },
    [data.students, data.registrations, session?.role]
  );

  const updateRegistration = useCallback(
    ({
      registrationId,
      institutionName,
      institutionAddress,
      internshipPeriod,
      supervisorName,
      registrationStatus,
    }: UpdateRegistrationInput) => {
      if (!institutionName.trim()) {
        return { ok: false, error: 'Nama instansi tempat magang wajib diisi.' };
      }
      if (!institutionAddress.trim()) {
        return { ok: false, error: 'Alamat instansi wajib diisi.' };
      }
      if (!internshipPeriod.trim()) {
        return { ok: false, error: 'Periode magang wajib diisi.' };
      }

      const target = data.registrations.find((r) => r.registration_id === registrationId);
      if (!target) {
        return { ok: false, error: 'Data pendaftaran tidak ditemukan.' };
      }

      if (session?.role === 'mahasiswa') {
        if (target.student_id !== session.student_id) {
          return { ok: false, error: 'Anda tidak memiliki akses untuk mengubah pendaftaran ini.' };
        }
        if (target.registration_status === 'cancelled') {
          return { ok: false, error: 'Pendaftaran yang sudah dibatalkan tidak dapat diubah.' };
        }
      }

      const updated: Registration = {
        ...target,
        institution_name: institutionName.trim(),
        institution_address: institutionAddress.trim(),
        internship_period: internshipPeriod.trim(),
        supervisor_name: supervisorName.trim() || 'Belum ditentukan',
        registration_status:
          session?.role === 'admin' && registrationStatus
            ? registrationStatus
            : target.registration_status,
      };

      setData((prev) => ({
        ...prev,
        registrations: prev.registrations.map((r) =>
          r.registration_id === registrationId ? updated : r
        ),
      }));

      return { ok: true, registration: updated };
    },
    [data.registrations, session]
  );

  const deleteRegistration = useCallback(
    (registrationId: string) => {
      const target = data.registrations.find((r) => r.registration_id === registrationId);
      if (!target) {
        return { ok: false, error: 'Data pendaftaran tidak ditemukan.' };
      }

      if (session?.role === 'mahasiswa' && target.student_id !== session.student_id) {
        return { ok: false, error: 'Anda tidak memiliki akses untuk menghapus pendaftaran ini.' };
      }

      const hasPendingCancellation = data.cancellationRequests.some(
        (req) => req.registration_id === registrationId && req.request_status === 'pending'
      );

      if (hasPendingCancellation) {
        return {
          ok: false,
          error:
            'Pendaftaran tidak dapat dihapus karena masih memiliki pengajuan pembatalan yang berstatus Menunggu.',
        };
      }

      setData((prev) => ({
        ...prev,
        registrations: prev.registrations.filter((r) => r.registration_id !== registrationId),
        cancellationRequests: prev.cancellationRequests.filter(
          (req) => req.registration_id !== registrationId
        ),
      }));

      return { ok: true };
    },
    [data.registrations, data.cancellationRequests, session]
  );

  const reviewRegistration = useCallback(
    ({
      registrationId,
      decision,
    }: {
      registrationId: string;
      decision: 'accepted' | 'rejected';
    }) => {
      if (!session || session.role !== 'admin') {
        return { ok: false, error: 'Anda tidak memiliki hak akses untuk memproses pendaftaran.' };
      }

      const target = data.registrations.find((r) => r.registration_id === registrationId);
      if (!target) {
        return { ok: false, error: 'Data pendaftaran tidak ditemukan.' };
      }

      if (target.registration_status !== 'pending') {
        return { ok: false, error: 'Pendaftaran ini sudah diproses sebelumnya.' };
      }

      setData((prev) => ({
        ...prev,
        registrations: prev.registrations.map((r) =>
          r.registration_id === registrationId ? { ...r, registration_status: decision } : r
        ),
      }));

      return { ok: true };
    },
    [data.registrations, session]
  );

  const submitCancellationRequest = useCallback(
    ({
      registrationId,
      studentId,
      reason,
    }: {
      registrationId: string;
      studentId: string;
      reason: string;
    }) => {
      const trimmedReason = reason.trim();
      if (!trimmedReason) {
        return { ok: false, error: 'Silakan isi alasan pembatalan terlebih dahulu.' };
      }

      const registration = data.registrations.find(
        (r) => r.registration_id === registrationId && r.student_id === studentId
      );

      if (!registration) {
        return { ok: false, error: 'Data pendaftaran tidak ditemukan.' };
      }

      if (registration.registration_status !== 'accepted') {
        return {
          ok: false,
          error: 'Pengajuan pembatalan hanya dapat dilakukan ketika status pendaftaran Diterima.',
        };
      }

      const hasPending = data.cancellationRequests.some(
        (req) => req.registration_id === registrationId && req.request_status === 'pending'
      );

      if (hasPending) {
        return {
          ok: false,
          error: 'Anda masih memiliki pengajuan pembatalan yang berstatus Menunggu untuk pendaftaran ini.',
        };
      }

      const newRequest: CancellationRequest = {
        request_id: getNextId(
          'REQ-2026',
          data.cancellationRequests.map((r) => r.request_id)
        ),
        registration_id: registrationId,
        student_id: studentId,
        reason: trimmedReason,
        request_status: 'pending',
        admin_note: '',
        submitted_at: new Date().toISOString(),
        reviewed_at: null,
        reviewed_by: null,
      };

      setData((prev) => ({
        ...prev,
        cancellationRequests: [newRequest, ...prev.cancellationRequests],
      }));

      return { ok: true, request: newRequest };
    },
    [data.registrations, data.cancellationRequests]
  );

  const reviewCancellationRequest = useCallback(
    ({
      requestId,
      decision,
      adminNote,
    }: {
      requestId: string;
      decision: 'approved' | 'rejected';
      adminNote: string;
    }) => {
      if (!session || session.role !== 'admin') {
        return { ok: false, error: 'Anda tidak memiliki hak akses untuk memproses pengajuan.' };
      }

      const targetRequest = data.cancellationRequests.find((r) => r.request_id === requestId);
      if (!targetRequest) {
        return { ok: false, error: 'Pengajuan tidak ditemukan.' };
      }

      if (targetRequest.request_status !== 'pending') {
        return {
          ok: false,
          error: 'Pengajuan yang sudah diproses tidak dapat diubah kembali.',
        };
      }

      const nowIso = new Date().toISOString();
      const trimmedNote = adminNote.trim();

      setData((prev) => ({
        ...prev,
        cancellationRequests: prev.cancellationRequests.map((req) =>
          req.request_id === requestId
            ? {
                ...req,
                request_status: decision,
                admin_note: trimmedNote,
                reviewed_at: nowIso,
                reviewed_by: session.name,
              }
            : req
        ),
        registrations: prev.registrations.map((reg) => {
          if (reg.registration_id !== targetRequest.registration_id) return reg;
          return {
            ...reg,
            registration_status: decision === 'approved' ? 'cancelled' : 'accepted',
          };
        }),
      }));

      return { ok: true };
    },
    [data.cancellationRequests, session]
  );

  return (
    <SimpknContext.Provider
      value={{
        session,
        data,
        isLoading,
        login,
        logout,
        resetDemoData,
        getStudentById,
        getRegistrationsByStudentId,
        getRegistrationByStudentId,
        getRegistrationById,
        getRequestsByStudentId,
        getRequestById,
        createRegistration,
        updateRegistration,
        deleteRegistration,
        reviewRegistration,
        submitCancellationRequest,
        reviewCancellationRequest,
      }}
    >
      {children}
    </SimpknContext.Provider>
  );
};

export function useSimpkn(): SimpknContextValue {
  const ctx = useContext(SimpknContext);
  if (!ctx) {
    throw new Error('useSimpkn harus digunakan di dalam SimpknProvider.');
  }
  return ctx;
}
