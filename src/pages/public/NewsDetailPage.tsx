import {
  ArrowLeft,
  CalendarCheck,
  ExternalLink,
  FileText,
  PlusCircle,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  EmptyState,
  PreviewStateGate,
  StatusBadge,
} from '../../components/ui';
import { formatReadableDate } from '../../data/seedData';

export function NewsDetailPage() {
  const {
    state,
    activeNewsId,
    navigate,
    buildPageUrl,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const article =
    state.news.find((n) => n.id === activeNewsId) || state.news[0] || null;

  if (!article) {
    return (
      <EmptyState
        title="News article not found"
        description="This news item may have been deleted or has not been published yet."
        actionLabel="Go to All News"
        onAction={() => navigate('public', 'news')}
      />
    );
  }

  const allNewsUrl = buildPageUrl('public', 'news');
  const newTabUrl = buildPageUrl('public', 'news-detail', article.id);

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="News article unavailable"
    >
      <article className="stack-lg" style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div className="row-between">
          <a href={allNewsUrl} className="btn btn-subtle">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>All Hospital News</span>
          </a>

          <a
            href={newTabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <ExternalLink size={18} aria-hidden="true" />
            <span>Open in New Tab</span>
          </a>
        </div>

        <div className="card stack-md">
          <div className="row-between">
            <div className="row-wrap">
              <span style={{ color: '#1D4ED8', fontWeight: 700 }}>{article.category}</span>
              <span style={{ color: '#4B5563' }}>•</span>
              <span style={{ color: '#4B5563' }}>
                {formatReadableDate(article.publishedDate)}
              </span>
              <span style={{ color: '#4B5563' }}>•</span>
              <span style={{ color: '#4B5563' }}>By {article.author}</span>
            </div>
            <StatusBadge status={article.status} />
          </div>

          <h1 style={{ margin: 0 }}>{article.title}</h1>

          <p className="section-offwhite" style={{ margin: 0, fontWeight: 600 }}>
            {article.summary}
          </p>

          {article.imageDataUrl && (
            <img
              src={article.imageDataUrl}
              alt={article.title}
              style={{
                width: '100%',
                maxHeight: '380px',
                objectFit: 'cover',
                borderRadius: '8px',
                border: '1px solid #D1D5DB',
              }}
            />
          )}

          <div className="stack-sm">
            {article.content.split(/\n+/).map((para, index) => (
              <p key={index} style={{ margin: 0 }}>
                {para}
              </p>
            ))}
          </div>

          {article.attachmentName && (
            <div className="section-offwhite row-wrap">
              <FileText size={18} color="#1D4ED8" aria-hidden="true" />
              <span>
                Attached file: <strong>{article.attachmentName}</strong>
              </span>
            </div>
          )}
        </div>

        <div className="row-wrap">
          <a
            href={buildPageUrl('patient', state.currentPatient ? 'book' : 'signin')}
            className="btn btn-primary btn-full-mobile"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            <span>Book Appointment</span>
          </a>

          <a
            href={buildPageUrl('public', 'news-upload')}
            className="btn btn-secondary btn-full-mobile"
          >
            <PlusCircle size={18} aria-hidden="true" />
            <span>Upload Another News Item</span>
          </a>
        </div>
      </article>
    </PreviewStateGate>
  );
}
