
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Check,
} from 'lucide-react';

function ProfilePage() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(
    localStorage.getItem('purplemerit-user') || '{}'
  );

  const [name, setName] = useState(savedUser.name || '');
  const [email] = useState(savedUser.email || '');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [category, setCategory] = useState('Content Creator');
  const [photo, setPhoto] = useState('');
  const [message, setMessage] = useState('');

  function handlePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Please choose a valid image.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Please choose an image smaller than 5 MB.');
      return;
    }

    setPhoto(URL.createObjectURL(file));
    setMessage('');
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !username.trim()) {
      setMessage('Please enter your name and username.');
      return;
    }

    const profile = {
      name: name.trim(),
      email,
      username: username.trim(),
      category,
      bio: bio.trim(),
      photo,
    };

    try {
      localStorage.setItem(
        'purplemerit-profile',
        JSON.stringify(profile)
      );

      navigate('/website');
    } catch {
      setMessage('Unable to save profile. Please try a smaller photo.');
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-topbar">
        <Link to="/" className="brand-logo">
          purple<span>merit</span>
          <span className="brand-dot">.</span>
        </Link>

        <span className="onboarding-progress">
          STEP 01 / 02
        </span>
      </div>

      <section className="profile-container">
        <div className="profile-intro">
          <span className="section-kicker">
            LET'S GET TO KNOW YOU
          </span>

          <h1>Make it personal.</h1>

          <p>
            Tell us a little about yourself. This is where your creator
            journey begins.
          </p>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="photo-upload-area">
            <label
              htmlFor="profile-photo"
              className="photo-upload"
            >
              {photo ? (
                <img src={photo} alt="Profile preview" />
              ) : (
                <Camera size={25} />
              )}

              <span className="photo-add">+</span>
            </label>

            <div>
              <label
                htmlFor="profile-photo"
                className="photo-upload-title"
              >
                Add a profile photo
              </label>

              <p>PNG, JPG or WEBP · Maximum 5 MB</p>

              <input
                id="profile-photo"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handlePhoto}
                hidden
              />
            </div>
          </div>

          <label htmlFor="creator-name">Your name</label>

          <input
            id="creator-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label htmlFor="creator-email">Email address</label>

          <input
            id="creator-email"
            type="email"
            value={email}
            readOnly
          />

          <label htmlFor="creator-username">
            Creator username
          </label>

          <div className="username-input">
            <span>@</span>

            <input
              id="creator-username"
              type="text"
              placeholder="yourname"
              value={username}
              onChange={(event) =>
                setUsername(
                  event.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9_]/g, '')
                )
              }
              required
            />
          </div>

          <label htmlFor="creator-category">
            What best describes you?
          </label>

          <select
            id="creator-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>Content Creator</option>
            <option>Educator</option>
            <option>Coach</option>
            <option>Consultant</option>
            <option>Artist</option>
            <option>Other</option>
          </select>

          <label htmlFor="creator-bio">
            A little about you
          </label>

          <textarea
            id="creator-bio"
            rows={4}
            placeholder="Tell people what you do and what you love..."
            value={bio}
            onChange={(event) => setBio(event.target.value)}
          />

          <p className="profile-hint">
            <Check size={14} />
            You can always update your profile later.
          </p>

          {message && (
            <p className="form-error" role="alert">
              {message}
            </p>
          )}

          <button type="submit" className="auth-submit">
            Save and continue
            <ArrowRight size={17} />
          </button>
        </form>
      </section>

      <p className="auth-footer">© 2026 PurpleMerit</p>
    </main>
  );
}

export default ProfilePage;
