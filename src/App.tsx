import { useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  CircleUserRound,
  Grid3X3,
  Heart,
  Home,
  Instagram,
  LockKeyhole,
  MapPin,
  MoreHorizontal,
  Music2,
  UserRound,
  Play,
  Send,
  Share2,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { profileConfig, type ProfilePost } from '@/config';

type Tab = 'posts' | 'media';

type FallbackImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  variant?: 'cover' | 'avatar' | 'post' | 'media';
};

function FallbackImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'post',
}: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`image-fallback image-fallback-${variant} ${className}`} role="img" aria-label={fallbackLabel}>
        <Sparkles size={variant === 'avatar' ? 20 : 28} strokeWidth={1.5} />
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setHasError(true)} />;
}

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [leaveMessage, setLeaveMessage] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('posts');
  const [shareState, setShareState] = useState('');
  const subscriptionRef = useRef<HTMLElement>(null);
  const posts = profileConfig.posts;

  const scrollToSubscription = () => {
    subscriptionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const copyProfileLink = async () => {
    const shareUrl = window.location.href || profileConfig.site.shareUrl;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareState(profileConfig.labels.copySuccess);
    } catch {
      setShareState(profileConfig.labels.copyUnavailable);
    }

    window.setTimeout(() => setShareState(''), 2200);
  };

  if (!hasEntered) {
    return (
      <main className="entry-shell">
        <div className="entry-glow entry-glow-one" />
        <div className="entry-glow entry-glow-two" />
        <section className="entry-card" aria-labelledby="entry-title">
          <div className="entry-mark" aria-hidden="true">
            <Sparkles size={22} />
          </div>
          <p className="eyebrow">{profileConfig.entry.eyebrow}</p>
          <h1 id="entry-title">{profileConfig.entry.title}</h1>
          <p className="entry-body">{profileConfig.entry.body}</p>
          <div className="entry-rule" />
          <button className="primary-button entry-button" onClick={() => setHasEntered(true)}>
            {profileConfig.entry.confirmLabel}
            <ArrowUpRight size={18} />
          </button>
          <button className="text-button" onClick={() => setLeaveMessage(profileConfig.entry.leaveMessage)}>
            {profileConfig.entry.leaveLabel}
          </button>
          <p className="entry-note">{leaveMessage || profileConfig.entry.note}</p>
        </section>
        <div className="entry-footer">
          <span className="online-dot" /> {profileConfig.profile.status}
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="profile-frame">
        <header className="topbar">
          <div className="topbar-brand">
            <div className="brand-dot"><Sparkles size={14} /></div>
            <span>{profileConfig.profile.displayName}</span>
          </div>
          <div className="topbar-actions">
            {shareState && <span className="share-toast" role="status">{shareState}</span>}
            <button className="icon-button topbar-back" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
              <ArrowUp size={19} />
            </button>
            <button className="icon-button topbar-share" onClick={copyProfileLink} aria-label={profileConfig.labels.share}>
              <Share2 size={19} />
            </button>
          </div>
        </header>

        <section className="hero-section" aria-label="Creator profile header">
          <div className="cover-wrap">
            <FallbackImage
              src={profileConfig.profile.coverImage}
              alt={profileConfig.labels.coverAlt}
              fallbackLabel={profileConfig.labels.missingImage}
              variant="cover"
            />
            <div className="cover-overlay" />
            <div className="cover-caption">
              <span className="cover-caption-kicker">{profileConfig.labels.coverKicker}</span>
              <span className="cover-caption-line">{profileConfig.labels.coverLine}</span>
            </div>
          </div>
          <div className="profile-actions">
            <div className="avatar-ring">
              <FallbackImage
                src={profileConfig.profile.avatarImage}
                alt={profileConfig.profile.displayName}
                fallbackLabel={profileConfig.labels.missingImage}
                variant="avatar"
              />
            </div>
            <div className="action-group">
              {shareState && <span className="share-toast" role="status">{shareState}</span>}
              <button className="share-button" onClick={copyProfileLink} aria-label={profileConfig.labels.share}>
                <Share2 size={19} />
              </button>
            </div>
          </div>

          <div className="profile-intro">
            <div className="name-row">
              <h1>{profileConfig.profile.displayName}</h1>
              <BadgeCheck className="verified-icon" size={21} fill="currentColor" aria-label={profileConfig.profile.verificationLabel} />
            </div>
            <div className="meta-row">
              <span>{profileConfig.profile.username}</span>
              <span className="meta-divider">•</span>
              <span className="online-status"><span className="online-dot" />{profileConfig.profile.status}</span>
            </div>
            <div className="details-row">
              <span>{profileConfig.profile.joined}</span>
              <span className="detail-location"><MapPin size={14} />{profileConfig.profile.location}</span>
            </div>
            <p className="profile-description">{profileConfig.profile.description}</p>
            <div className="audience-line">
              <span><CircleUserRound size={15} />{profileConfig.profile.followers}</span>
              <span className="audience-divider" />
              <span>{profileConfig.labels.audienceNote}</span>
            </div>
          </div>

          <div className="social-row" aria-label="Social links">
            {profileConfig.socialLinks.map((social) => (
              <a key={social.label} className="social-button" href={social.href} target="_blank" rel="noreferrer">
                {social.shortLabel === 'IG' ? <Instagram size={16} /> : social.shortLabel === 'X' ? <X size={16} /> : <Music2 size={16} />}
                <span>{social.label}</span>
                <ArrowUpRight size={13} className="social-arrow" />
              </a>
            ))}
          </div>
        </section>

        <section className="subscription-section" ref={subscriptionRef} aria-labelledby="subscription-heading">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Exclusive access</p>
              <h2 id="subscription-heading">{profileConfig.subscriptions.heading}</h2>
              <p className="section-subheading">{profileConfig.subscriptions.subheading}</p>
            </div>
            <div className="access-badge"><Zap size={14} fill="currentColor" /> {profileConfig.labels.accessBadge}</div>
          </div>
          <div className="plan-list">
            {[profileConfig.subscriptions.monthly, profileConfig.subscriptions.quarterly].map((plan, index) => (
              <a key={plan.title} className={`plan-card ${index === 0 ? 'plan-card-featured' : ''}`} href={plan.href} target="_blank" rel="noreferrer">
                <div className="plan-copy">
                  <span className="plan-eyebrow">{plan.eyebrow}</span>
                  <span className="plan-title">{plan.title}</span>
                  <span className="plan-detail">{plan.detail}</span>
                </div>
                <div className="plan-price-wrap">
                  <span className="plan-price">{plan.price}</span>
                  <span className="plan-arrow"><ArrowUpRight size={17} /></span>
                </div>
              </a>
            ))}
          </div>
          <p className="secure-note"><Check size={14} /> {profileConfig.labels.secureNote}</p>
        </section>

        <section className="content-section" aria-label="Creator content">
          <div className="tabs" role="tablist" aria-label="Profile content tabs">
            <button className={activeTab === 'posts' ? 'tab active' : 'tab'} onClick={() => setActiveTab('posts')} role="tab" aria-selected={activeTab === 'posts'}>
              <span>{profileConfig.labels.postsTab}</span><span className="tab-count">{posts.length}</span>
            </button>
            <button className={activeTab === 'media' ? 'tab active' : 'tab'} onClick={() => setActiveTab('media')} role="tab" aria-selected={activeTab === 'media'}>
              <span>{profileConfig.labels.mediaTab}</span><span className="tab-count">{posts.length}</span>
            </button>
          </div>

          {activeTab === 'posts' ? (
            <div className="post-feed">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} onUnlock={scrollToSubscription} />
              ))}
            </div>
          ) : (
            <div className="media-grid">
              {posts.map((post) => (
                <MediaTile key={post.id} post={post} onUnlock={scrollToSubscription} />
              ))}
            </div>
          )}
        </section>

        <nav className="bottom-nav" aria-label="Profile navigation">
          <button className="bottom-nav-item active" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Home"><Home size={20} /></button>
          <button className="bottom-nav-item" onClick={() => setActiveTab('posts')} aria-label={profileConfig.labels.postsTab}><Grid3X3 size={19} /></button>
          <button className="bottom-nav-item" onClick={() => setActiveTab('media')} aria-label={profileConfig.labels.mediaTab}><UserRound size={20} /></button>
          <button className="bottom-nav-item" onClick={copyProfileLink} aria-label={profileConfig.labels.share}><Share2 size={19} /></button>
        </nav>

        <footer className="profile-footer">
          <div className="footer-brand"><div className="brand-dot"><Sparkles size={12} /></div><span>{profileConfig.labels.footerBrand}</span></div>
          <span>{profileConfig.labels.footerNote}</span>
        </footer>
      </div>
    </main>
  );
}

function PostCard({ post, onUnlock }: { post: ProfilePost; onUnlock: () => void }) {
  return (
    <article className="post-card">
      <div className="post-header">
        <FallbackImage
          src={profileConfig.profile.avatarImage}
          alt={profileConfig.profile.displayName}
          fallbackLabel={profileConfig.labels.missingImage}
          variant="avatar"
          className="post-avatar"
        />
        <div className="post-byline">
          <div className="post-name-line"><strong>{profileConfig.profile.displayName}</strong><BadgeCheck size={14} fill="currentColor" /></div>
          <span>{post.date}</span>
        </div>
        <button className="post-more" aria-label={profileConfig.labels.postOptions}><MoreHorizontal size={19} /></button>
      </div>
      <p className="post-caption">{post.caption}</p>
      <div className="post-image-wrap">
        <FallbackImage
          src={post.image}
          alt={post.locked ? profileConfig.labels.lockedImageAlt : profileConfig.labels.openImageAlt}
          fallbackLabel={profileConfig.labels.missingImage}
          variant="post"
          className={post.locked ? 'post-image blurred-image' : 'post-image'}
        />
        {post.locked && <LockedOverlay onUnlock={onUnlock} />}
        {!post.locked && <div className="image-tag"><Play size={12} fill="currentColor" /> {profileConfig.labels.previewLabel}</div>}
      </div>
      <div className="post-footer">
        <span><Heart size={16} /> {profileConfig.labels.privatePostLabel}</span>
        <span><Send size={15} /> {profileConfig.labels.sharePostLabel}</span>
      </div>
    </article>
  );
}

function LockedOverlay({ onUnlock }: { onUnlock: () => void }) {
  return (
    <div className="locked-overlay">
      <div className="lock-icon"><LockKeyhole size={20} /></div>
      <span className="locked-label">{profileConfig.labels.lockedLabel}</span>
      <button className="unlock-button" onClick={onUnlock}>{profileConfig.labels.unlock}<ChevronRight size={15} /></button>
    </div>
  );
}

function MediaTile({ post, onUnlock }: { post: ProfilePost; onUnlock: () => void }) {
  return (
    <button className="media-tile" onClick={post.locked ? onUnlock : undefined} aria-label={post.locked ? profileConfig.labels.unlock : post.caption}>
      <FallbackImage
        src={post.image}
        alt={post.locked ? profileConfig.labels.lockedImageAlt : profileConfig.labels.openImageAlt}
        fallbackLabel={profileConfig.labels.missingImage}
        variant="media"
        className={post.locked ? 'media-image blurred-image' : 'media-image'}
      />
      {post.locked && <div className="media-lock"><LockKeyhole size={16} /></div>}
      {!post.locked && <div className="media-open"><Play size={13} fill="currentColor" /></div>}
    </button>
  );
}

export default App;
