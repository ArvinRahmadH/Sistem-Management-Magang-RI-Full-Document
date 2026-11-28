export type UserRole = 'mahasiswa' | 'admin';

export type RegistrationStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled';

export type RequestStatus = 'pending' | 'approved' | 'rejected';

export interface Student {
  student_id: string;
  name: string;
  nim: string;
  program_study: string;
  email: string;
}

export interface Registration {
  registration_id: string;
  student_id: string;
  institution_name: string;
  institution_address: string;
  internship_period: string;
  supervisor_name: string;
  registered_at: string;
  registration_status: RegistrationStatus;
}

export interface CancellationRequest {
  request_id: string;
  registration_id: string;
  student_id: string;
  reason: string;
  request_status: RequestStatus;
  admin_note: string;
  submitted_at: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
}

export interface DemoAccount {
  id: string;
  username: string;
  aliases?: string[];
  password: string;
  role: UserRole;
  name: string;
  roleLabel: string;
  student_id?: string;
}

export interface AuthSession {
  userId: string;
  username: string;
  name: string;
  role: UserRole;
  roleLabel: string;
  student_id?: string;
}

export interface SimpknStoreData {
  students: Student[];
  registrations: Registration[];
  cancellationRequests: CancellationRequest[];
}
