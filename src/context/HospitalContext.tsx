import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Appointment,
  AppointmentRequest,
  AppointmentStatus,
  ConsentStatus,
  Department,
  Doctor,
  Holiday,
  HospitalState,
  MedicalReport,
  NewsArticle,
  PatientUser,
  Prescription,
  PrescriptionItem,
  Role,
  ScreenId,
  StoreStatus,
  UiStatePreview,
} from '../types';
import { createSeedState } from '../data/seedData';
import { SITE_CONTENT } from '../config/siteContent';

const STORAGE_KEY = 'hospital_site_state_v2';
const DOCTOR_FILTER_KEY = 'arogya_selected_doctor_filter';
const UI_PREVIEW_KEY = 'arogya_ui_preview';

const VALID_ROLES: Role[] = ['public', 'patient', 'reception', 'doctor', 'store', 'admin'];
const VALID_SCREENS: ScreenId[] = [
  'home',
  'about',
  'doctors',
  'doctor-profile',
  'treatments',
  'acupuncture',
  'ayurveda',
  'faqs',
  'request-appointment',
  'news',
  'news-upload',
  'news-detail',
  'contact',
  'signin',
  'book',
  'appointments',
  'reports',
  'queue',
  'today',
  'consultation',
  'prescriptions',
  'setup',
];

const SCREEN_LABELS: Record<ScreenId, string> = {
  home: 'Home',
  about: 'About Us',
  doctors: 'Doctors',
  'doctor-profile': 'Our Doctor',
  treatments: 'Treatments',
  acupuncture: 'Acupuncture',
  ayurveda: 'Ayurveda',
  faqs: 'Patient Resources & FAQs',
  'request-appointment': 'Appointments',
  news: 'Hospital News',
  'news-upload': 'Upload News',
  'news-detail': 'News Article',
  contact: 'Contact Us',
  signin: 'Patient Sign In',
  book: 'Book Appointment',
  appointments: 'My Appointments',
  reports: 'My Reports',
  queue: 'Reception Queue',
  today: "Doctor's Patients",
  consultation: 'Consultation',
  prescriptions: 'Medical Store',
  setup: 'Admin Setup',
};

export interface BuildUrlOptions {
  articleId?: string;
  appointmentId?: string;
  doctorId?: string;
}

export function buildPageUrl(
  role: Role,
  screen: ScreenId,
  articleIdOrOptions?: string | BuildUrlOptions
): string {
  const params = new URLSearchParams();
  params.set('role', role);
  params.set('screen', screen);

  const opts: BuildUrlOptions =
    typeof articleIdOrOptions === 'string'
      ? { articleId: articleIdOrOptions }
      : articleIdOrOptions || {};

  if (opts.articleId) {
    params.set('article', opts.articleId);
  }
  if (opts.appointmentId) {
    params.set('appointment', opts.appointmentId);
  }
  if (opts.doctorId) {
    params.set('doctor', opts.doctorId);
  }
  return `${window.location.pathname}?${params.toString()}`;
}

function readLocationRoute(): {
  role: Role;
  screen: ScreenId;
  articleId: string | null;
  appointmentId: string | null;
  doctorId: string | null;
} {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawRole = params.get('role') as Role | null;
    const rawScreen = params.get('screen') as ScreenId | null;
    const articleId = params.get('article');
    const appointmentId = params.get('appointment');
    const doctorId = params.get('doctor');
    const role: Role = rawRole && VALID_ROLES.includes(rawRole) ? rawRole : 'public';
    const screen: ScreenId =
      rawScreen && VALID_SCREENS.includes(rawScreen) ? rawScreen : 'home';
    return { role, screen, articleId, appointmentId, doctorId };
  } catch {
    return {
      role: 'public',
      screen: 'home',
      articleId: null,
      appointmentId: null,
      doctorId: null,
    };
  }
}

interface BookAppointmentInput {
  patientId: string;
  patientName: string;
  patientMobile: string;
  departmentId: string;
  doctorId: string;
  date: string;
  slot: string;
  type: 'Online' | 'Walk-in';
  reason?: string;
}

interface SaveConsultationInput {
  appointmentId: string;
  notes: string;
  items: PrescriptionItem[];
  reportUpload?: {
    title: string;
    category: 'Lab Report' | 'Imaging' | 'Consultation Upload';
    fileName: string;
    summary: string;
  };
}

interface NavigateOptions {
  articleId?: string | null;
  appointmentId?: string | null;
  doctorId?: string | null;
}

interface HospitalContextValue {
  state: HospitalState;
  role: Role;
  screen: ScreenId;
  activeNewsId: string | null;
  activeDoctorProfileId: string | null;
  uiPreview: UiStatePreview;
  setUiPreview: (preview: UiStatePreview) => void;
  navigate: (role: Role, screen: ScreenId, options?: NavigateOptions) => void;
  openNewsArticle: (articleId: string) => void;
  openDoctorProfile: (doctorId: string) => void;
  buildPageUrl: (
    role: Role,
    screen: ScreenId,
    articleIdOrOptions?: string | BuildUrlOptions
  ) => string;
  selectedDoctorFilter: string | null;
  setSelectedDoctorFilter: (doctorId: string | null) => void;
  activeConsultationId: string | null;
  openConsultation: (appointmentId: string) => void;
  isSlotTaken: (doctorId: string, date: string, slot: string, ignoreAppointmentId?: string) => boolean;
  isHoliday: (date: string) => Holiday | undefined;
  signInPatient: (mobile: string, name?: string) => void;
  signOutPatient: () => void;
  bookAppointment: (input: BookAppointmentInput) => Appointment;
  submitAppointmentRequest: (input: {
    patientName: string;
    mobile: string;
    treatment: string;
    preferredDate: string;
    preferredTime?: string;
    message?: string;
  }) => AppointmentRequest;
  confirmAppointmentRequest: (requestId: string) => void;
  cancelAppointment: (appointmentId: string) => void;
  rescheduleAppointment: (appointmentId: string, newDate: string, newSlot: string) => void;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  setActiveDoctor: (doctorId: string) => void;
  saveConsultation: (input: SaveConsultationInput) => Prescription;
  updateConsent: (prescriptionId: string, decision: 'consented' | 'declined') => void;
  advancePrescriptionStatus: (prescriptionId: string, nextStatus: StoreStatus) => void;
  addDoctor: (doc: Omit<Doctor, 'id'>) => Doctor;
  addDepartment: (dept: Omit<Department, 'id'>) => Department;
  updateDoctorSchedule: (doctorId: string, availableDays: string[], slots: string[]) => void;
  addHoliday: (date: string, label: string) => void;
  removeHoliday: (holidayId: string) => void;
  addNewsArticle: (
    article: Omit<NewsArticle, 'id' | 'createdAt' | 'publishedDate'> & {
      publishedDate?: string;
    }
  ) => NewsArticle;
  deleteNewsArticle: (articleId: string) => void;
  resetDemoData: () => void;
}

const HospitalContext = createContext<HospitalContextValue | undefined>(undefined);

function loadInitialState(): HospitalState {
  const seed = createSeedState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<HospitalState>;
      if (parsed && Array.isArray(parsed.doctors) && Array.isArray(parsed.appointments)) {
        const existingDeptIds = new Set((parsed.departments || []).map((d) => d.id));
        const missingDepts = seed.departments.filter((d) => !existingDeptIds.has(d.id));
        const existingDocIds = new Set(parsed.doctors.map((d) => d.id));
        const missingDocs = seed.doctors.filter((d) => !existingDocIds.has(d.id));
        return {
          ...seed,
          ...parsed,
          departments: [...(parsed.departments || seed.departments), ...missingDepts],
          doctors: [...parsed.doctors, ...missingDocs],
          appointmentRequests: Array.isArray(parsed.appointmentRequests)
            ? parsed.appointmentRequests
            : [],
          news: Array.isArray(parsed.news) ? parsed.news : seed.news,
        };
      }
    }
  } catch {
    // Fallback to clean seed state if localStorage is unavailable or corrupted
  }
  return seed;
}

function readSessionValue(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<HospitalState>(loadInitialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const initialRoute = readLocationRoute();
  const [role] = useState<Role>(initialRoute.role);
  const [screen] = useState<ScreenId>(initialRoute.screen);
  const [activeNewsId] = useState<string | null>(initialRoute.articleId);
  const [activeDoctorProfileId] = useState<string | null>(initialRoute.doctorId);
  const [activeConsultationId, setActiveConsultationId] = useState<string | null>(
    initialRoute.appointmentId
  );

  const [uiPreview, setUiPreviewState] = useState<UiStatePreview>(() => {
    const saved = readSessionValue(UI_PREVIEW_KEY) as UiStatePreview | null;
    if (saved === 'loading' || saved === 'empty' || saved === 'error') return saved;
    return 'normal';
  });

  const [selectedDoctorFilter, setSelectedDoctorFilterState] = useState<string | null>(() =>
    readSessionValue(DOCTOR_FILTER_KEY)
  );

  const setUiPreview = useCallback((preview: UiStatePreview) => {
    setUiPreviewState(preview);
    try {
      sessionStorage.setItem(UI_PREVIEW_KEY, preview);
    } catch {
      // Ignore
    }
  }, []);

  const setSelectedDoctorFilter = useCallback((doctorId: string | null) => {
    setSelectedDoctorFilterState(doctorId);
    try {
      if (doctorId) {
        sessionStorage.setItem(DOCTOR_FILTER_KEY, doctorId);
      } else {
        sessionStorage.removeItem(DOCTOR_FILTER_KEY);
      }
    } catch {
      // Ignore
    }
  }, []);

  // Synchronously persist state so any immediate browser navigation sees fresh data
  const commitState = useCallback((updater: (prev: HospitalState) => HospitalState) => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in prototype mode
    }
    setState(next);
    return next;
  }, []);

  // Set descriptive browser tab & history title for current page
  useEffect(() => {
    const articleTitle =
      screen === 'news-detail' && activeNewsId
        ? state.news.find((n) => n.id === activeNewsId)?.title
        : undefined;
    const pageTitle = articleTitle || SCREEN_LABELS[screen] || SITE_CONTENT.hospitalName;
    document.title = `${pageTitle} — ${SITE_CONTENT.hospitalName}`;
  }, [activeNewsId, screen, state.news]);

  // Sync updates across open browser tabs
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as HospitalState;
          if (parsed && Array.isArray(parsed.doctors)) {
            stateRef.current = parsed;
            setState(parsed);
          }
        } catch {
          // Ignore invalid JSON
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Perform real browser navigation so browser Back/Forward/History count every page change
  const navigate = useCallback(
    (nextRole: Role, nextScreen: ScreenId, options?: NavigateOptions) => {
      const nextUrl = buildPageUrl(nextRole, nextScreen, {
        articleId: options?.articleId || undefined,
        appointmentId: options?.appointmentId || undefined,
        doctorId: options?.doctorId || undefined,
      });
      window.location.assign(nextUrl);
    },
    []
  );

  const openNewsArticle = useCallback(
    (articleId: string) => {
      navigate('public', 'news-detail', { articleId });
    },
    [navigate]
  );

  const openDoctorProfile = useCallback(
    (doctorId: string) => {
      navigate('public', 'doctor-profile', { doctorId });
    },
    [navigate]
  );

  const openConsultation = useCallback(
    (appointmentId: string) => {
      setActiveConsultationId(appointmentId);
      navigate('doctor', 'consultation', { appointmentId });
    },
    [navigate]
  );

  const isSlotTaken = (
    doctorId: string,
    date: string,
    slot: string,
    ignoreAppointmentId?: string
  ): boolean => {
    return state.appointments.some(
      (apt) =>
        apt.id !== ignoreAppointmentId &&
        apt.doctorId === doctorId &&
        apt.date === date &&
        apt.slot === slot &&
        apt.status !== 'Cancelled'
    );
  };

  const isHoliday = (date: string): Holiday | undefined => {
    return state.holidays.find((h) => h.date === date);
  };

  const signInPatient = (mobile: string, name?: string) => {
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    const existingApt = stateRef.current.appointments.find((a) => a.patientMobile === cleaned);
    const patient: PatientUser =
      cleaned === '9876543210'
        ? {
            id: 'pat-demo',
            name: name?.trim() || 'Rohan Sharma',
            mobile: '9876543210',
            age: 32,
            gender: 'Male',
          }
        : {
            id: existingApt?.patientId || `pat-${cleaned}`,
            name: name?.trim() || existingApt?.patientName || 'Guest Patient',
            mobile: cleaned,
            age: 29,
            gender: 'Not specified',
          };

    commitState((prev) => ({
      ...prev,
      currentPatient: patient,
    }));
  };

  const signOutPatient = () => {
    commitState((prev) => ({
      ...prev,
      currentPatient: null,
    }));
  };

  const bookAppointment = (input: BookAppointmentInput): Appointment => {
    const tokenNumber = `T-${stateRef.current.nextTokenSeq}`;
    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      tokenNumber,
      patientId: input.patientId,
      patientName: input.patientName,
      patientMobile: input.patientMobile,
      departmentId: input.departmentId,
      doctorId: input.doctorId,
      date: input.date,
      slot: input.slot,
      status: input.type === 'Walk-in' ? 'Waiting' : 'Confirmed',
      type: input.type,
      reason: input.reason || 'General OPD Consultation',
      createdAt: new Date().toISOString(),
    };

    commitState((prev) => ({
      ...prev,
      appointments: [newAppointment, ...prev.appointments],
      nextTokenSeq: prev.nextTokenSeq + 1,
    }));

    return newAppointment;
  };

  const cancelAppointment = (appointmentId: string) => {
    commitState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((apt) =>
        apt.id === appointmentId ? { ...apt, status: 'Cancelled' } : apt
      ),
    }));
  };

  const rescheduleAppointment = (appointmentId: string, newDate: string, newSlot: string) => {
    commitState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((apt) =>
        apt.id === appointmentId
          ? {
              ...apt,
              date: newDate,
              slot: newSlot,
              status: apt.status === 'Cancelled' ? 'Confirmed' : apt.status,
            }
          : apt
      ),
    }));
  };

  const updateAppointmentStatus = (appointmentId: string, status: AppointmentStatus) => {
    commitState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((apt) =>
        apt.id === appointmentId ? { ...apt, status } : apt
      ),
    }));
  };

  const setActiveDoctor = (doctorId: string) => {
    commitState((prev) => ({
      ...prev,
      activeDoctorId: doctorId,
    }));
  };

  const saveConsultation = (input: SaveConsultationInput): Prescription => {
    const current = stateRef.current;
    const apt = current.appointments.find((a) => a.id === input.appointmentId);
    if (!apt) {
      throw new Error('Appointment not found');
    }
    const doctor = current.doctors.find((d) => d.id === apt.doctorId);
    const department = current.departments.find((d) => d.id === apt.departmentId);
    const nowTime = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newRx: Prescription = {
      id: `rx-${Date.now()}`,
      appointmentId: apt.id,
      tokenNumber: apt.tokenNumber,
      patientId: apt.patientId,
      patientName: apt.patientName,
      patientMobile: apt.patientMobile,
      doctorId: apt.doctorId,
      doctorName: doctor?.name || 'Duty Doctor',
      departmentName: department?.name || 'OPD',
      date: apt.date,
      notes: input.notes,
      items: input.items,
      consentStatus: 'pending_consent',
      storeStatus: null,
      createdAt: new Date().toISOString(),
    };

    const newReport: MedicalReport | null = input.reportUpload
      ? {
          id: `rep-${Date.now()}`,
          appointmentId: apt.id,
          patientId: apt.patientId,
          patientName: apt.patientName,
          title: input.reportUpload.title,
          category: input.reportUpload.category,
          uploadedBy: doctor?.name || 'Duty Doctor',
          date: apt.date,
          fileName: input.reportUpload.fileName,
          summary: input.reportUpload.summary,
        }
      : null;

    commitState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === apt.id ? { ...a, status: 'Completed' } : a
      ),
      prescriptions: [newRx, ...prev.prescriptions.filter((rx) => rx.appointmentId !== apt.id)],
      reports: newReport ? [newReport, ...prev.reports] : prev.reports,
      consentHistory: [
        {
          id: `con-${Date.now()}`,
          prescriptionId: newRx.id,
          patientName: apt.patientName,
          action: 'Awaiting Patient Decision',
          timestamp: `${apt.date} ${nowTime}`,
          details: `Prescription created by ${doctor?.name || 'Doctor'} for token ${apt.tokenNumber}. Held from Medical Store until patient consents.`,
        },
        ...prev.consentHistory,
      ],
    }));

    return newRx;
  };

  const updateConsent = (prescriptionId: string, decision: 'consented' | 'declined') => {
    const nowStr = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    commitState((prev) => {
      const target = prev.prescriptions.find((p) => p.id === prescriptionId);
      if (!target) return prev;

      const updatedPrescriptions = prev.prescriptions.map((rx) => {
        if (rx.id !== prescriptionId) return rx;
        const consentStatus: ConsentStatus = decision;
        return {
          ...rx,
          consentStatus,
          storeStatus: decision === 'consented' ? ('New' as StoreStatus) : null,
          consentedAt: new Date().toISOString(),
        };
      });

      const logEntry = {
        id: `con-${Date.now()}`,
        prescriptionId,
        patientName: target.patientName,
        action:
          decision === 'consented'
            ? ('Shared with Medical Store' as const)
            : ('Kept Patient-Only Copy' as const),
        timestamp: nowStr,
        details:
          decision === 'consented'
            ? `Patient consented to share prescription for ${target.tokenNumber} with Hospital Medical Store.`
            : `Patient declined sharing prescription for ${target.tokenNumber}. Only patient retains a copy.`,
      };

      return {
        ...prev,
        prescriptions: updatedPrescriptions,
        consentHistory: [logEntry, ...prev.consentHistory],
      };
    });
  };

  const advancePrescriptionStatus = (prescriptionId: string, nextStatus: StoreStatus) => {
    commitState((prev) => ({
      ...prev,
      prescriptions: prev.prescriptions.map((rx) => {
        if (rx.id !== prescriptionId || rx.consentStatus !== 'consented') return rx;
        return {
          ...rx,
          storeStatus: nextStatus,
          dispensedAt: nextStatus === 'Dispensed' ? new Date().toISOString() : rx.dispensedAt,
        };
      }),
    }));
  };

  const addDoctor = (doc: Omit<Doctor, 'id'>): Doctor => {
    const newDoctor: Doctor = {
      ...doc,
      id: `doc-${Date.now()}`,
    };
    commitState((prev) => ({
      ...prev,
      doctors: [...prev.doctors, newDoctor],
    }));
    return newDoctor;
  };

  const addDepartment = (dept: Omit<Department, 'id'>): Department => {
    const newDept: Department = {
      ...dept,
      id: `dept-${Date.now()}`,
    };
    commitState((prev) => ({
      ...prev,
      departments: [...prev.departments, newDept],
    }));
    return newDept;
  };

  const updateDoctorSchedule = (doctorId: string, availableDays: string[], slots: string[]) => {
    commitState((prev) => ({
      ...prev,
      doctors: prev.doctors.map((d) =>
        d.id === doctorId ? { ...d, availableDays, slots } : d
      ),
    }));
  };

  const addHoliday = (date: string, label: string) => {
    commitState((prev) => {
      const exists = prev.holidays.some((h) => h.date === date);
      if (exists) {
        return {
          ...prev,
          holidays: prev.holidays.map((h) => (h.date === date ? { ...h, label } : h)),
        };
      }
      return {
        ...prev,
        holidays: [...prev.holidays, { id: `hol-${Date.now()}`, date, label }],
      };
    });
  };

  const removeHoliday = (holidayId: string) => {
    commitState((prev) => ({
      ...prev,
      holidays: prev.holidays.filter((h) => h.id !== holidayId),
    }));
  };

  const addNewsArticle = (
    article: Omit<NewsArticle, 'id' | 'createdAt' | 'publishedDate'> & {
      publishedDate?: string;
    }
  ): NewsArticle => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const created: NewsArticle = {
      ...article,
      id: `news-${Date.now()}`,
      publishedDate: article.publishedDate || todayIso,
      createdAt: new Date().toISOString(),
    };
    commitState((prev) => ({
      ...prev,
      news: [created, ...prev.news],
    }));
    return created;
  };

  const deleteNewsArticle = (articleId: string) => {
    commitState((prev) => ({
      ...prev,
      news: prev.news.filter((n) => n.id !== articleId),
    }));
  };

  const submitAppointmentRequest = (input: {
    patientName: string;
    mobile: string;
    treatment: string;
    preferredDate: string;
    preferredTime?: string;
    message?: string;
  }): AppointmentRequest => {
    const newReq: AppointmentRequest = {
      id: `req-${Date.now()}`,
      patientName: input.patientName,
      mobile: input.mobile,
      treatment: input.treatment,
      preferredDate: input.preferredDate,
      preferredTime: input.preferredTime,
      message: input.message,
      status: 'Requested',
      createdAt: new Date().toISOString(),
    };
    commitState((prev) => ({
      ...prev,
      appointmentRequests: [newReq, ...prev.appointmentRequests],
    }));
    return newReq;
  };

  const confirmAppointmentRequest = (requestId: string) => {
    commitState((prev) => ({
      ...prev,
      appointmentRequests: prev.appointmentRequests.map((r) =>
        r.id === requestId ? { ...r, status: 'Confirmed' } : r
      ),
    }));
  };

  const resetDemoData = () => {
    const fresh = createSeedState();
    stateRef.current = fresh;
    setState(fresh);
    setUiPreview('normal');
    setSelectedDoctorFilter(null);
    setActiveConsultationId(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  return (
    <HospitalContext.Provider
      value={{
        state,
        role,
        screen,
        activeNewsId,
        activeDoctorProfileId,
        uiPreview,
        setUiPreview,
        navigate,
        openNewsArticle,
        openDoctorProfile,
        buildPageUrl,
        selectedDoctorFilter,
        setSelectedDoctorFilter,
        activeConsultationId,
        openConsultation,
        isSlotTaken,
        isHoliday,
        signInPatient,
        signOutPatient,
        bookAppointment,
        submitAppointmentRequest,
        confirmAppointmentRequest,
        cancelAppointment,
        rescheduleAppointment,
        updateAppointmentStatus,
        setActiveDoctor,
        saveConsultation,
        updateConsent,
        advancePrescriptionStatus,
        addDoctor,
        addDepartment,
        updateDoctorSchedule,
        addHoliday,
        removeHoliday,
        addNewsArticle,
        deleteNewsArticle,
        resetDemoData,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospital() {
  const ctx = useContext(HospitalContext);
  if (!ctx) {
    throw new Error('useHospital must be used within HospitalProvider');
  }
  return ctx;
}
