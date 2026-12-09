import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Image as ImageIcon,
  Newspaper,
  Upload,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import {
  LoadingState,
  PreviewStateGate,
  SuccessBanner,
} from '../../components/ui';
import { NewsArticle, NewsCategory } from '../../types';

export function NewsUploadPage() {
  const {
    addNewsArticle,
    navigate,
    openNewsArticle,
    buildPageUrl,
    uiPreview,
    setUiPreview,
  } = useHospital();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Hospital Notice');
  const [author, setAuthor] = useState('Hospital Administration');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'Published' | 'Notice'>('Published');
  const [attachmentName, setAttachmentName] = useState<string | undefined>(undefined);
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [createdArticle, setCreatedArticle] = useState<NewsArticle | null>(null);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachmentName(file.name);

    if (file.type.startsWith('image/') && file.size <= 1_500_000) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImageDataUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setImageDataUrl(undefined);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a news headline.');
      return;
    }
    if (!summary.trim()) {
      setError('Please enter a short summary.');
      return;
    }
    if (!content.trim()) {
      setError('Please enter the full news content.');
      return;
    }

    setError('');
    setUploading(true);
    window.setTimeout(() => {
      const created = addNewsArticle({
        title: title.trim(),
        category,
        author: author.trim() || 'Hospital Desk',
        summary: summary.trim(),
        content: content.trim(),
        status,
        attachmentName,
        imageDataUrl,
      });
      setUploading(false);
      setCreatedArticle(created);
    }, 350);
  };

  const resetForm = () => {
    setCreatedArticle(null);
    setTitle('');
    setSummary('');
    setContent('');
    setAttachmentName(undefined);
    setImageDataUrl(undefined);
    setError('');
  };

  if (createdArticle) {
    const newTabUrl = buildPageUrl('public', 'news-detail', createdArticle.id);
    return (
      <PreviewStateGate
        uiPreview={uiPreview}
        onResetPreview={() => setUiPreview('normal')}
        emptyTitle="No published article"
      >
        <div className="stack-lg" style={{ maxWidth: '720px', margin: '0 auto' }}>
          <SuccessBanner message={`News published: "${createdArticle.title}"`} />

          <div className="card stack-md">
            <h1 style={{ margin: 0 }}>Your News Is Live</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              You can open the newly published article as a new page in this web app (and use Back /
              Forward or the Visited Pages bar to traverse) or open it in a new browser tab.
            </p>

            <div className="section-offwhite stack-sm">
              <strong>{createdArticle.title}</strong>
              <p style={{ margin: 0, color: '#4B5563' }}>
                {createdArticle.category} • {createdArticle.author}
              </p>
              <p style={{ margin: 0 }}>{createdArticle.summary}</p>
            </div>

            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-primary btn-full-mobile"
                onClick={() => openNewsArticle(createdArticle.id)}
              >
                <Newspaper size={18} aria-hidden="true" />
                <span>Open News Page</span>
              </button>

              <a
                href={newTabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-full-mobile"
              >
                <ExternalLink size={18} aria-hidden="true" />
                <span>Open in New Tab</span>
              </a>

              <button
                type="button"
                className="btn btn-subtle"
                onClick={() => navigate('public', 'news')}
              >
                All News
              </button>

              <button type="button" className="btn btn-subtle" onClick={resetForm}>
                Upload Another
              </button>
            </div>
          </div>
        </div>
      </PreviewStateGate>
    );
  }

  return (
    <PreviewStateGate
      uiPreview={uiPreview}
      onResetPreview={() => setUiPreview('normal')}
      emptyTitle="Upload news form unavailable"
    >
      <div className="stack-lg" style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div className="row-between">
          <div>
            <h1>Upload Hospital News</h1>
            <p style={{ margin: 0, color: '#4B5563' }}>
              Publish announcements, health camps, or notices. Open your published page directly or
              in a new tab.
            </p>
          </div>

          <div className="row-wrap">
            <a
              href={buildPageUrl('public', 'news-upload')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-subtle"
            >
              <ExternalLink size={18} aria-hidden="true" />
              <span>New Tab</span>
            </a>
            <button
              type="button"
              className="btn btn-subtle"
              onClick={() => navigate('public', 'news')}
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>Back to News</span>
            </button>
          </div>
        </div>

        {uploading ? (
          <LoadingState message="Uploading and publishing news..." />
        ) : (
          <form className="card stack-md" onSubmit={handleSubmit} noValidate>
            {error && (
              <div className="banner-error" role="alert">
                <div className="row-wrap">
                  <AlertCircle size={20} aria-hidden="true" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="news-title" className="form-label">
                News Headline
              </label>
              <input
                id="news-title"
                type="text"
                className="form-input"
                placeholder="e.g. Free Eye Checkup Camp This Sunday"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="grid-cards">
              <div className="form-field">
                <label htmlFor="news-category" className="form-label">
                  Category
                </label>
                <select
                  id="news-category"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as NewsCategory)}
                >
                  <option value="Hospital Notice">Hospital Notice</option>
                  <option value="Health Camp">Health Camp</option>
                  <option value="Vaccination Drive">Vaccination Drive</option>
                  <option value="Department Update">Department Update</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="news-author" className="form-label">
                  Published By (Department / Author)
                </label>
                <input
                  id="news-author"
                  type="text"
                  className="form-input"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="news-status" className="form-label">
                Badge Type
              </label>
              <select
                id="news-status"
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Published' | 'Notice')}
              >
                <option value="Published">Published (Green)</option>
                <option value="Notice">Notice (Yellow)</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="news-summary" className="form-label">
                Short Summary
              </label>
              <input
                id="news-summary"
                type="text"
                className="form-input"
                placeholder="One-line overview shown in the News list"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="news-content" className="form-label">
                Full News Content
              </label>
              <textarea
                id="news-content"
                className="form-textarea"
                style={{ minHeight: '140px' }}
                placeholder="Write full announcement details, timings, location, and instructions..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            {/* Image or Attachment Upload Box */}
            <div className="upload-box">
              <ImageIcon size={28} color="#1D4ED8" aria-hidden="true" />
              <strong>Upload News Image or Flyer (Optional)</strong>
              <p style={{ margin: 0, color: '#4B5563' }}>
                Select an image (.png, .jpg, .webp) for a live preview or a PDF flyer.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                style={{ display: 'none' }}
                onChange={handleFilePick}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={18} aria-hidden="true" />
                <span>Choose Image / File</span>
              </button>

              {attachmentName && (
                <div className="card stack-sm" style={{ width: '100%', textAlign: 'left' }}>
                  <div className="row-between">
                    <strong>{attachmentName}</strong>
                    <button
                      type="button"
                      className="btn btn-subtle"
                      onClick={() => {
                        setAttachmentName(undefined);
                        setImageDataUrl(undefined);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                  {imageDataUrl && (
                    <img
                      src={imageDataUrl}
                      alt="Uploaded news preview"
                      style={{
                        width: '100%',
                        maxHeight: '220px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                    />
                  )}
                </div>
              )}
            </div>

            <div>
              <button type="submit" className="btn btn-primary btn-full-mobile">
                <Upload size={18} aria-hidden="true" />
                <span>Publish News</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </PreviewStateGate>
  );
}
