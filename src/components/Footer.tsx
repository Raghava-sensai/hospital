import { HeartPulse, Mail, MapPin, PhoneCall } from 'lucide-react';
import { useHospital } from '../context/HospitalContext';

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
              <span>Arogya Care Hospital</span>
            </div>
            <p style={{ margin: 0, color: '#D7D7D0' }}>
              Patient-first outpatient care, diagnostics, and integrative Acupuncture &amp; Ayurveda
              services.
            </p>
            <p style={{ margin: 0, color: '#D7D7D0' }}>
              <MapPin size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} /> 42
              Health Park Road, Indiranagar, Bengaluru 560038
            </p>
            <p style={{ margin: 0, color: '#D7D7D0' }}>
              <PhoneCall size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Helpdesk: +91 80 4100 0200 • Emergency: 108
            </p>
            <p style={{ margin: 0, color: '#D7D7D0' }}>
              <Mail size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              care@arogyacare.example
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
                  All Treatments &amp; Departments
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'doctors')} className="footer-link">
                  General Medicine &amp; Cardiology
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'doctors')} className="footer-link">
                  Pediatrics, Orthopedics &amp; Dermatology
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
                  FAQs &amp; Patient Resources
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'news')} className="footer-link">
                  Hospital News
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'news-upload')} className="footer-link">
                  Upload News
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="stack-sm">
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-list">
              <li>
                <a href={buildPageUrl('public', 'contact')} className="footer-link">
                  Contact Us &amp; Enquiries
                </a>
              </li>
              <li>
                <a href={buildPageUrl('public', 'contact')} className="footer-link">
                  Find Us / Campus Map
                </a>
              </li>
              <li style={{ color: '#D7D7D0' }}>OPD: Mon–Sat, 8:30 AM – 6:30 PM</li>
              <li style={{ color: '#D7D7D0' }}>Medical Store: 8:00 AM – 9:00 PM</li>
              <li style={{ color: '#FACC15', fontWeight: 600 }}>24×7 Emergency: 108</li>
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
              Terms &amp; Consent Policy
            </a>{' '}
            •{' '}
            <a href={buildPageUrl('public', 'contact')} className="footer-link">
              Medical Disclaimer
            </a>
          </span>
          <span>© 2026 Arogya Care Hospital • Clickable Prototype (Simulated data only)</span>
        </div>
      </div>
    </footer>
  );
}
