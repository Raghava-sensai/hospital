import { useState } from 'react';
import {
  ExternalLink,
  FileText,
  Newspaper,
  PlusCircle,
  Search,
  Trash2,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  ConfirmationDialog,
  EmptyState,
  PreviewStateGate,
  StatusBadge,
  SuccessBanner,
} from '../../components/ui';
import { NewsArticle, NewsCategory } from '../../types';
import { formatReadableDate } from '../../data/seedData';

const CATEGORIES: Array<'all' | NewsCategory> = [
  'all',
  'Health Camp',
  'Vaccination Drive',
  'Hospital Notice',
  'Department Update',
];

export function NewsPage() {
  const {
    state,
    navigate,
    openNewsArticle,
    buildPageUrl,
    deleteNewsArticle,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const [categoryFilter, setCategoryFilter] = useState<'all' | NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<NewsArticle | null>(null);
  const [feedback, setFeedback] = useState('');

  const filteredNews = state.news.filter((item) => {
    const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const uploadNewTabUrl = buildPageUrl('public', 'news-upload');

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="No hospital news published yet"
    >
      <div className="stack-lg">
        <div className="row-between">
          <div>
            <h1>Hospital News &amp; Announcements</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Read health camps, notices, and updates — open any article as a new page or in a new
              browser tab.
            </p>
          </div>

          <div className="row-wrap">
            <a
              href={uploadNewTabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={18} aria-hidden="true" />
              <span>Upload Page in New Tab</span>
            </a>

            <button
              type="button"
              className="btn btn-primary btn-full-mobile"
              onClick={() => navigate('public', 'news-upload')}
            >
              <PlusCircle size={18} aria-hidden="true" />
              <span>Upload News</span>
            </button>
          </div>
        </div>

        {feedback && <SuccessBanner message={feedback} onDismiss={() => setFeedback('')} />}

        {/* Filter & Search */}
        <section className="section-offwhite grid-cards">
          <div className="form-field">
            <label htmlFor="news-category-filter" className="form-label">
              Filter by Category
            </label>
            <select
              id="news-category-filter"
              className="form-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'all' | NewsCategory)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? `All Categories (${state.news.length})` : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="news-search" className="form-label">
              Search News
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="news-search"
                type="text"
                className="form-input"
                placeholder="Search title, author, or summary..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Search
                size={18}
                color="#4B5563"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0.75rem', top: '13px' }}
              />
            </div>
          </div>
        </section>

        {filteredNews.length === 0 ? (
          <EmptyState
            title="No news matches your filter"
            description="Clear your search or upload a new hospital news announcement."
            actionLabel="Show All News"
            onAction={() => {
              setCategoryFilter('all');
              setSearchQuery('');
            }}
          />
        ) : (
          <div className="stack-md">
            {filteredNews.map((article) => {
              const articleTabUrl = buildPageUrl('public', 'news-detail', article.id);
              return (
                <article key={article.id} className="card stack-md">
                  <div className="row-between">
                    <div className="stack-sm">
                      <div className="row-wrap">
                        <span
                          style={{
                            color: '#1D4ED8',
                            fontWeight: 700,
                            fontSize: '0.9375rem',
                          }}
                        >
                          {article.category}
                        </span>
                        <span style={{ color: '#4B5563' }}>•</span>
                        <span style={{ color: '#4B5563' }}>
                          {formatReadableDate(article.publishedDate)}
                        </span>
                        <span style={{ color: '#4B5563' }}>•</span>
                        <span style={{ color: '#4B5563' }}>{article.author}</span>
                      </div>
                      <h2 style={{ margin: 0 }}>{article.title}</h2>
                    </div>

                    <StatusBadge status={article.status} />
                  </div>

                  {article.imageDataUrl && (
                    <img
                      src={article.imageDataUrl}
                      alt={article.title}
                      style={{
                        width: '100%',
                        maxHeight: '260px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        border: '1px solid #E5E7EB',
                      }}
                    />
                  )}

                  <p style={{ margin: 0 }}>{article.summary}</p>

                  {article.attachmentName && (
                    <p style={{ margin: 0, color: '#4B5563' }}>
                      <FileText
                        size={16}
                        aria-hidden="true"
                        style={{ verticalAlign: 'text-bottom', marginRight: '0.25rem' }}
                      />
                      Attachment: <strong>{article.attachmentName}</strong>
                    </p>
                  )}

                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => openNewsArticle(article.id)}
                    >
                      <Newspaper size={18} aria-hidden="true" />
                      <span>Open News Page</span>
                    </button>

                    <a
                      href={articleTabUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-subtle"
                    >
                      <ExternalLink size={18} aria-hidden="true" />
                      <span>Open in New Tab</span>
                    </a>

                    <button
                      type="button"
                      className="btn btn-subtle"
                      style={{ color: '#B91C1C', borderColor: '#B91C1C' }}
                      onClick={() => setDeleteTarget(article)}
                    >
                      <Trash2 size={18} aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <ConfirmationDialog
          open={Boolean(deleteTarget)}
          title="Delete this news item?"
          message={
            deleteTarget
              ? `Remove "${deleteTarget.title}" from the hospital news board?`
              : ''
          }
          confirmLabel="Delete News"
          confirmVariant="danger"
          onConfirm={() => {
            if (!deleteTarget) return;
            deleteNewsArticle(deleteTarget.id);
            setFeedback(`Deleted news item "${deleteTarget.title}".`);
            setDeleteTarget(null);
          }}
          onCancel={() => setDeleteTarget(null)}
        />
      </div>
    </PreviewStateGate>
  );
}
