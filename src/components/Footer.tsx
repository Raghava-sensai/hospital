import { HeartPulse, Mail, MapPin, PhoneCall } from 'lucide-react';
import { useHospital } from '../context/HospitalContext';
import { SITE_CONTENT } from '../config/siteContent';

export function Footer() {
  const { buildPageUrl } = useHospital();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Column 1: Hospital Details */}
          <div className="stack-sm">
            <div className="row-wrap" style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.125rem' }}>
              <HeartPulse size={22} aria-hidden="true" />
              <span>{SITE_CONTENT.hospitalName}</span>
            </div>
            <p style={{ margin: 0, color: '#CBD5E1' }}>{SITE_CONTENT.tagline}</p>
            <p style={{ margin: 0, color: '#CBD5E1' }}>
              <MapPin size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              {SITE_CONTENT.address}
            </p>
            <p style={{ margin: 0, color: '#CBD5E1' }}>
              <PhoneCall size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              {SITE_CONTENT.phoneDisplay}
            </p>
            <p style={{ margin: 0, color: '#CBD5E1' }}>
              <Mail size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              {SITE_CONTENT.email}
            </p>
          </div>

          {/* Column 2: Treatments */}
          <div className="stack-sm">
            <h2 className="footer-heading">Treatments</h2>
            <ul className="footer-list">
              <li>
                <a href={buildPageUrl('public', 'acupuncture')} className="footer-link">
                  Acupuncture
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'ayurveda')} className="footer-link">
                  Ayurveda
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'treatments')} className="footer-link">
                  All Treatments
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'doctors')} className="footer-link">
                  Departments &amp; Specialists
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="stack-sm">
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-list">
              <li>
                <a href={buildPageUrl('public', 'about')} className="footer-link">
                  About Us
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'doctor-profile')} className="footer-link">
                  Our Doctor
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'request-appointment')} className="footer-link">
                  Appointments
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'faqs')} className="footer-link">
                  FAQs
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'news')} className="footer-link">
                  News &amp; Updates
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'news-upload')} className="footer-link">
                  Upload News
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Portals */}
          <div className="stack-sm">
            <h2 className="footer-heading">Contact &amp; Hours</h2>
            <ul className="footer-list">
              <li>
                <a href={buildPageUrl('public', 'contact')} className="footer-link">
                  Contact Us &amp; Map
                </a>
              </li>
              <li style={{ color: '#CBD5E1' }}>{SITE_CONTENT.hours.opd}</li>
              <li style={{ color: '#CBD5E1' }}>Pharmacy: {SITE_CONTENT.hours.pharmacy}</li>
              <li style={{ color: '#FDE047', fontWeight: 600 }}>
                Emergency: {SITE_CONTENT.emergencyNumber}
              </li>
              <li>
                <a href={buildPageUrl('patient', 'signin')} className="footer-link">
                  Patient &amp; Staff Portal
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            <a href={buildPageUrl('public', 'contact')} className="footer-link">
              Privacy Policy
            </a>{' '}
            •{' '}
            <a href={buildPageUrl('public', 'contact')} className="footer-link">
              Terms &amp; Disclaimer
            </a>
          </span>
          <span>© 2026 {SITE_CONTENT.hospitalName}</span>
        </div>
      </div>
    </footer>
  );
}
