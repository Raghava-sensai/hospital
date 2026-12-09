import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  FileHeart,
  HeartPulse,
  Home,
  Info,
  Menu,
  Newspaper,
  PhoneCall,
  Pill,
  PlusCircle,
  RotateCcw,
  Settings,
  Stethoscope,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useHospital } from '../context/HospitalContext';
import { Role, ScreenId, UiStatePreview } from '../types';

interface NavChild {
  label: string;
  screen: ScreenId;
}

interface NavItem {
  label: string;
  screen: ScreenId;
  icon: typeof Home;
  children?: NavChild[];
}

const ROLE_CONFIG: Record<
  Role,
  {
    label: string;
    defaultScreen: ScreenId;
    nav: NavItem[];
  }
> = {
  public: {
    label: 'Public Site',
    defaultScreen: 'home',
    nav: [
      { label: 'Home', screen: 'home', icon: Home },
      { label: 'About Us', screen: 'about', icon: Info },
      {
        label: 'Our Doctor',
        screen: 'doctor-profile',
        icon: Stethoscope,
        children: [
          { label: 'Featured Doctor Profile', screen: 'doctor-profile' },
          { label: 'All Doctors Directory', screen: 'doctors' },
        ],
      },
      {
        label: 'Treatments',
        screen: 'treatments',
        icon: HeartPulse,
        children: [
          { label: 'All Treatments', screen: 'treatments' },
          { label: 'Acupuncture', screen: 'acupuncture' },
          { label: 'Ayurveda', screen: 'ayurveda' },
        ],
      },
      {
        label: 'Patient Resources',
        screen: 'faqs',
        icon: Newspaper,
        children: [
          { label: 'FAQs & Visit Prep', screen: 'faqs' },
          { label: 'Hospital News', screen: 'news' },
          { label: 'Upload News', screen: 'news-upload' },
        ],
      },
      { label: 'Contact Us', screen: 'contact', icon: Building2 },
    ],
  },
  patient: {
    label: 'Patient',
    defaultScreen: 'book',
    nav: [
      { label: 'Book', screen: 'book', icon: CalendarCheck },
      { label: 'My Appointments', screen: 'appointments', icon: ClipboardList },
      { label: 'My Reports', screen: 'reports', icon: FileHeart },
      { label: 'Sign In', screen: 'signin', icon: UserCheck },
    ],
  },
  reception: {
    label: 'Reception',
    defaultScreen: 'queue',
    nav: [{ label: 'Queue Board', screen: 'queue', icon: Users }],
  },
  doctor: {
    label: 'Doctor',
    defaultScreen: 'today',
    nav: [
      { label: "Today's Patients", screen: 'today', icon: Stethoscope },
      { label: 'Consultation', screen: 'consultation', icon: ClipboardList },
    ],
  },
  store: {
    label: 'Medical Store',
    defaultScreen: 'prescriptions',
    nav: [{ label: 'Prescriptions', screen: 'prescriptions', icon: Pill }],
  },
  admin: {
    label: 'Admin',
    defaultScreen: 'setup',
    nav: [
      { label: 'Setup', screen: 'setup', icon: Settings },
      { label: 'Upload News', screen: 'news-upload', icon: PlusCircle },
    ],
  },
};

export function Header() {
  const {
    role,
    screen,
    buildPageUrl,
    state,
    uiPreview,
    setUiPreview,
    resetDemoData,
  } = useHospital();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const currentNav = ROLE_CONFIG[role].nav;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const getRoleTargetUrl = (nextRole: Role) => {
    const targetScreen =
      nextRole === 'patient' && !state.currentPatient
        ? 'signin'
        : ROLE_CONFIG[nextRole].defaultScreen;
    return buildPageUrl(nextRole, targetScreen);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="header-top">
            <a
              href={buildPageUrl('public', 'home')}
              className="brand-btn"
              style={{ textDecoration: 'none' }}
            >
              <HeartPulse size={26} aria-hidden="true" />
              <span>Arogya Care Hospital</span>
            </a>

            <div className="row-wrap" style={{ gap: '0.5rem' }}>
              <a
                href="tel:108"
                className="emergency-pill"
                aria-label="Emergency helpline 108"
              >
                <PhoneCall size={18} aria-hidden="true" />
                <span>Emergency: 108</span>
              </a>

              <button
                type="button"
                className="menu-toggle-btn"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          <nav
            ref={navRef}
            className={`nav-bar ${menuOpen ? 'open' : ''}`}
            aria-label={`${ROLE_CONFIG[role].label} navigation`}
          >
            {currentNav.map((item) => {
              const Icon = item.icon;
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isDropdownOpen = openDropdown === item.label;
              const isActive =
                screen === item.screen ||
                Boolean(item.children?.some((c) => c.screen === screen));

              if (hasChildren && item.children) {
                return (
                  <div key={item.label} className="nav-dropdown">
                    <button
                      type="button"
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                      }
                    >
                      <Icon size={18} aria-hidden="true" />
                      <span>{item.label}</span>
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>

                    {isDropdownOpen && (
                      <div className="nav-dropdown-menu" role="menu">
                        {item.children.map((child) => (
                          <a
                            key={child.screen}
                            href={buildPageUrl('public', child.screen)}
                            role="menuitem"
                            className={`nav-dropdown-item ${screen === child.screen ? 'active' : ''}`}
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.screen}
                  href={buildPageUrl(role, item.screen)}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}

            {role === 'public' && (
              <a
                href={buildPageUrl('public', 'request-appointment')}
                className="nav-book-cta"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* Prototype Role Switcher & UI State Preview Bar */}
      <div className="prototype-bar" role="region" aria-label="Prototype role switcher">
        <div className="prototype-bar-inner">
          <div className="stack-sm">
            <span style={{ fontWeight: 700, fontSize: '0.9375rem', color: '#4B5563' }}>
              Prototype Role Switcher (Test any area):
            </span>
            <div className="role-pills">
              {(Object.keys(ROLE_CONFIG) as Role[]).map((r) => (
                <a
                  key={r}
                  href={getRoleTargetUrl(r)}
                  className={`role-pill ${role === r ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  {ROLE_CONFIG[r].label}
                </a>
              ))}
            </div>
          </div>

          <div className="row-wrap">
            <label
              htmlFor="ui-state-preview"
              style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#4B5563' }}
            >
              UI State:
            </label>
            <select
              id="ui-state-preview"
              className="form-select"
              style={{ width: 'auto', minWidth: '140px' }}
              value={uiPreview}
              onChange={(e) => setUiPreview(e.target.value as UiStatePreview)}
            >
              <option value="normal">Normal Data</option>
              <option value="loading">Loading Screen</option>
              <option value="empty">Empty Screen</option>
              <option value="error">Error Screen</option>
            </select>

            <button
              type="button"
              className="btn btn-subtle"
              onClick={resetDemoData}
              title="Restore initial sample appointments, slots, and prescriptions"
            >
              <RotateCcw size={18} aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
