
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu } from 'lucide-react';

function LandingPage() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <Link to="/" className="brand-logo">
          purple<span>merit</span>
          <span className="brand-dot">.</span>
        </Link>

        <nav className="desktop-nav">
          <a href="#how-it-works">How it works</a>
          <a href="#for-creators">For creators</a>
          <Link to="/profile">Creator Profile</Link>
          <a href="#about">About us</a>
        </nav>

        <div className="header-actions">
          <Link to="/login" className="sign-in-link">Sign in</Link>
          <Link to="/signup" className="header-cta">
            Join as a creator <ArrowUpRight size={16} />
          </Link>
        </div>

        <button className="mobile-menu" aria-label="Menu">
          <Menu size={23} />
        </button>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR SPACE. YOUR COMMUNITY.
          </span>

          <h1>
            Your work deserves
            <br />
            <span>its own space.</span>
          </h1>

          <p className="hero-description">
            Build your personal website, connect with your audience
            and turn your time into something meaningful.
          </p>

          <div className="hero-actions">
            <Link to="/signup" className="primary-button">
              Get started <ArrowUpRight size={18} />
            </Link>
            <a href="#how-it-works" className="secondary-button">
              Discover more
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            Made for creators who do things differently.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="creator-card">
            <div className="creator-cover">
              <span className="cover-label">CREATOR SPACE / 001</span>
              <div className="cover-shape shape-one" />
              <div className="cover-shape shape-two" />
              <div className="cover-shape shape-three" />
            </div>

            <div className="creator-info">
              <div className="creator-avatar">A</div>
              <div>
                <h3>Aanya Sharma</h3>
                <p>Creator · Mumbai, India</p>
              </div>
              <span className="verified-mark">✓</span>
            </div>

            <div className="creator-divider" />

            <div className="creator-bottom">
              <span>MY CREATOR SPACE</span>
              <span className="creator-url">creators.app/aanya</span>
            </div>
          </div>

          <div className="floating-label label-top">
            <span className="floating-icon">✳</span>
            Your own website
          </div>

          <div className="floating-label label-bottom">
            <span className="floating-status" />
            Ready to connect
          </div>
        </div>
      </section>

      <section className="intro-strip" id="how-it-works">
        <span>ONE SPACE, MANY POSSIBILITIES</span>
        <p>
          Your identity. Your schedule. Your way of working.
        </p>
      </section>

      <section className="creator-section" id="for-creators">
        <div>
          <span className="section-kicker">BUILT AROUND YOU</span>
          <h2>A little more room to do what you love.</h2>
        </div>
        <p id="about">
          Create your website, share your availability and let people
          book time with you — all from one place.
        </p>
      </section>

      <footer className="site-footer">
        <Link to="/" className="brand-logo">
          purple<span>merit</span><span className="brand-dot">.</span>
        </Link>
        <span>© 2026 PurpleMerit. Made for creators.</span>
      </footer>
    </main>
  );
}

export default LandingPage;
