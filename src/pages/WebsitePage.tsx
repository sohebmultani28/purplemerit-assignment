
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  
  ArrowRight,
  Check,
  ExternalLink,
  Palette,
  Sparkles,
} from 'lucide-react';

type Theme = 'light' | 'dark' | 'lavender';

function WebsitePage() {
  const navigate = useNavigate();

  const profile = JSON.parse(
    localStorage.getItem('purplemerit-profile') || '{}'
  );

  const [theme, setTheme] = useState<Theme>('lavender');
  const [headline, setHeadline] = useState(
    `Hey, I'm ${profile.name || 'Your Name'}.`
  );
  const [description, setDescription] = useState(
    profile.bio || 'I create meaningful experiences and love connecting with people.'
  );

  const username = profile.username || 'yourname';
  const websiteUrl = `creators.app/${username}`;

  function handleContinue() {
    const websiteSettings = {
      theme,
      headline,
      description,
      websiteUrl,
    };

    localStorage.setItem(
      'purplemerit-website',
      JSON.stringify(websiteSettings)
    );

    navigate('/dashboard');
  }

  return (
    <main className="website-setup-page">
      <header className="website-topbar">
        <Link to="/" className="brand-logo">
          purple<span>merit</span><span className="brand-dot">.</span>
        </Link>

        <span className="onboarding-progress">STEP 02 / 02</span>
      </header>

      <section className="website-setup-container">
        <div className="website-heading">
          <span className="section-kicker">
            <Sparkles size={13} /> YOUR PERSONAL SPACE
          </span>

          <h1>Here's your website.</h1>

          <p>
            A little corner of the internet that's completely yours.
            Choose a look and make it feel like you.
          </p>
        </div>

        <div className="website-layout">
          <section className="website-preview-panel">
            <div className="preview-toolbar">
              <div className="preview-dots">
                <span />
                <span />
                <span />
              </div>

              <span className="preview-address">{websiteUrl}</span>

              <ExternalLink size={15} />
            </div>

            <div className={`creator-website-preview theme-${theme}`}>
              <div className="preview-site-nav">
                <span className="preview-site-logo">
                  {profile.name || 'Your Name'}.
                </span>
                <span>ABOUT</span>
                <span>CONNECT</span>
              </div>

              <div className="preview-site-content">
                <span className="preview-welcome">
                  WELCOME TO MY SPACE
                </span>

                <div className="preview-avatar">
                  {profile.photo ? (
                    <img src={profile.photo} alt="Creator" />
                  ) : (
                    (profile.name || 'Y').charAt(0).toUpperCase()
                  )}
                </div>

                <h2>{headline}</h2>

                <p>{description}</p>

                <button type="button" className="preview-contact-button">
                  Let's connect <ArrowRight size={14} />
                </button>
              </div>

              <div className="preview-site-footer">
                MADE WITH PURPLEMERIT
              </div>
            </div>

            <div className="preview-caption">
              <Check size={14} />
              Live preview · Changes update as you edit
            </div>
          </section>

          <aside className="website-customize-panel">
            <div className="customize-heading">
              <Palette size={19} />
              <div>
                <h2>Make it yours</h2>
                <p>Customize your website appearance.</p>
              </div>
            </div>

            <label className="website-field-label" htmlFor="website-headline">
              Your introduction
            </label>

            <input
              id="website-headline"
              className="website-text-input"
              value={headline}
              onChange={(event) => setHeadline(event.target.value)}
              placeholder="Introduce yourself"
            />

            <label className="website-field-label" htmlFor="website-description">
              Short description
            </label>

            <textarea
              id="website-description"
              className="website-text-input website-textarea"
              rows={4}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Tell visitors what you do..."
            />

            <div className="theme-heading">
              <span className="website-field-label">Choose a look</span>
              <span className="theme-note">CHANGE LATER ANYTIME</span>
            </div>

            <div className="theme-options">
              <button
                type="button"
                className={`theme-option ${theme === 'light' ? 'selected' : ''}`}
                onClick={() => setTheme('light')}
              >
                <span className="theme-swatch swatch-light" />
                <span>Minimal</span>
                {theme === 'light' && <Check size={15} />}
              </button>

              <button
                type="button"
                className={`theme-option ${theme === 'dark' ? 'selected' : ''}`}
                onClick={() => setTheme('dark')}
              >
                <span className="theme-swatch swatch-dark" />
                <span>Midnight</span>
                {theme === 'dark' && <Check size={15} />}
              </button>

              <button
                type="button"
                className={`theme-option ${theme === 'lavender' ? 'selected' : ''}`}
                onClick={() => setTheme('lavender')}
              >
                <span className="theme-swatch swatch-lavender" />
                <span>Lavender</span>
                {theme === 'lavender' && <Check size={15} />}
              </button>
            </div>

            <div className="website-url-box">
              <span>YOUR WEBSITE ADDRESS</span>
              <strong>{websiteUrl}</strong>
            </div>

            <button
              type="button"
              className="auth-submit website-continue"
              onClick={handleContinue}
            >
              Finish setup <ArrowRight size={17} />
            </button>

            <p className="website-footnote">
              You can change your website look anytime.
            </p>
          </aside>
        </div>
      </section>

      <p className="auth-footer">© 2026 PurpleMerit</p>
    </main>
  );
}

export default WebsitePage;
