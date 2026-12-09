export type Role = 'public' | 'patient' | 'reception' | 'doctor' | 'store' | 'admin';

export type PublicScreen =
  | 'home'
  | 'about'
  | 'doctors'
  | 'doctor-profile'
  | 'treatments'
  | 'acupuncture'
  | 'ayurveda'
  | 'faqs'
  | 'request-appointment'
  | 'news'
  | 'news-upload'
  | 'news-detail'
  | 'contact';
export type PatientScreen = 'signin' | 'book' | 'appointments' | 'reports';
export type ReceptionScreen = 'queue';
export type DoctorScreen = 'today' | 'consultation';
export type StoreScreen = 'prescriptions';
export type AdminScreen = 'setup';

export type ScreenId =
  | PublicScreen
  | PatientScreen
  | ReceptionScreen
  | DoctorScreen
  | StoreScreen
  | AdminScreen;

export type AppointmentStatus =
  | 'Confirmed'
  | 'Waiting'
  | 'In Consultation'
  | 'Completed'
  | 'Cancelled';

export type ConsentStatus = 'pending_consent' | 'consented' | 'declined';

export type StoreStatus = 'New' | 'Preparing' | 'Dispensed';

export type UiStatePreview = 'normal' | 'loading' | 'empty' | 'error';

export interface Department {
  id: string;
  name: string;
  description: string;
  timings: string;
  floor: string;
}

export interface Doctor {
  id: string;
  name: string;
  departmentId: string;
  qualification: string;
  experienceYears: number;
  room: string;
  availableDays: string[]; // e.g. ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  slots: string[]; // e.g. ['09:00 AM', '09:30 AM', ...]
  bio: string;
}

export interface PatientUser {
  id: string;
  name: string;
  mobile: string;
  age: number;
  gender: string;
}

export interface Appointment {
  id: string;
  tokenNumber: string;
  patientId: string;
  patientName: string;
  patientMobile: string;
  departmentId: string;
  doctorId: string;
  date: string; // YYYY-MM-DD
  slot: string; // e.g. '10:00 AM'
  status: AppointmentStatus;
  type: 'Online' | 'Walk-in';
  reason?: string;
  createdAt: string;
}

export interface PrescriptionItem {
  id: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  id: string;
  appointmentId: string;
  tokenNumber: string;
  patientId: string;
  patientName: string;
  patientMobile: string;
  doctorId: string;
  doctorName: string;
  departmentName: string;
  date: string;
  notes: string;
  items: PrescriptionItem[];
  consentStatus: ConsentStatus;
  storeStatus: StoreStatus | null; // null until patient consents
  createdAt: string;
  consentedAt?: string;
  dispensedAt?: string;
}

export interface MedicalReport {
  id: string;
  appointmentId?: string;
  patientId: string;
  patientName: string;
  title: string;
  category: 'Lab Report' | 'Imaging' | 'Consultation Upload';
  uploadedBy: string;
  date: string;
  fileName: string;
  summary: string;
}

export interface ConsentLogEntry {
  id: string;
  prescriptionId: string;
  patientName: string;
  action: 'Shared with Medical Store' | 'Kept Patient-Only Copy' | 'Awaiting Patient Decision';
  timestamp: string;
  details: string;
}

export interface Holiday {
  id: string;
  date: string; // YYYY-MM-DD
  label: string;
}

export type NewsCategory =
  | 'Hospital Notice'
  | 'Health Camp'
  | 'Vaccination Drive'
  | 'Department Update';

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  summary: string;
  content: string;
  author: string;
  publishedDate: string; // YYYY-MM-DD
  attachmentName?: string;
  imageDataUrl?: string;
  status: 'Published' | 'Notice';
  createdAt: string;
}

export interface AppointmentRequest {
  id: string;
  patientName: string;
  mobile: string;
  treatment: string;
  preferredDate: string;
  preferredTime?: string;
  message?: string;
  status: 'Requested' | 'Confirmed';
  createdAt: string;
}

export interface HospitalState {
  departments: Department[];
  doctors: Doctor[];
  appointments: Appointment[];
  appointmentRequests: AppointmentRequest[];
  prescriptions: Prescription[];
  reports: MedicalReport[];
  consentHistory: ConsentLogEntry[];
  holidays: Holiday[];
  news: NewsArticle[];
  currentPatient: PatientUser | null;
  activeDoctorId: string; // Which doctor is using the Doctor portal
  nextTokenSeq: number;
}
