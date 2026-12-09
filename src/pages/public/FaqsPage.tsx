import { CalendarCheck, HelpCircle, PhoneCall } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SITE_CONTENT } from '../../config/siteContent';
import { PreviewStateGate } from '../../components/ui';

export function FaqsPage() {
  const { buildPageUrl, uiPreview, setUiPreview } = useHospital();

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No FAQs available"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>FAQs &amp; Patient Resources</h1>
            <p style={{ margin: 0, color: '#475569' }}>
              Edit or expand these questions in src/config/siteContent.ts.
            </p>
          </div>
          <a
            href={buildPageUrl('public', 'request-appointment')}
            className="btn btn-primary btn-full-mobile"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Request Appointment</span>
          </a>
        </div>

        <div className="stack-lg">
          {SITE_CONTENT.faqs.map((section) => (
            <section key={section.group} className="stack-sm">
              <div className="row-wrap">
                <HelpCircle size={20} color="#059669" aria-hidden="true" />
                <h2 style={{ margin: 0 }}>{section.group}</h2>
              </div>
              <div className="stack-sm">
                {section.items.map((item) => (
                  <article key={item.q} className="card stack-sm">
                    <h3 style={{ margin: 0 }}>{item.q}</h3>
                    <p style={{ margin: 0, color: '#475569' }}>{item.a}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="section-offwhite row-between">
          <div>
            <h2 style={{ margin: 0 }}>Need Direct Assistance?</h2>
            <p style={{ margin: 0, color: '#475569' }}>{SITE_CONTENT.phoneDisplay}</p>
          </div>
          <div className="row-wrap">
            <a href={`tel:${SITE_CONTENT.emergencyNumber}`} className="btn btn-secondary">
              <PhoneCall size={18} aria-hidden="true" />
              <span>Emergency: {SITE_CONTENT.emergencyNumber}</span>
            </a>
            <a href={buildPageUrl('public', 'contact')} className="btn btn-subtle">
              Contact Us
            </a>
          </div>
        </section>
      </div>
    </PreviewStateGate>
  );
}
