
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

function SignupPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setMessage('Please fill in all the fields.');
      return;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long.');
      return;
    }

    if (!accepted) {
      setMessage('Please accept the terms to continue.');
      return;
    }

    const existingUser = localStorage.getItem('purplemerit-user');

    if (existingUser) {
      const parsedUser = JSON.parse(existingUser);

      if (parsedUser.email?.toLowerCase() === email.trim().toLowerCase()) {
        setMessage('An account with this email already exists. Please sign in.');
        return;
      }
    }

    localStorage.setItem(
      'purplemerit-user',
      JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        password,
      })
    );

    navigate('/profile');
  }

  return (
    <main className="auth-page">
      <div className="auth-topbar">
        <Link to="/" className="brand-logo">
          purple<span>merit</span><span className="brand-dot">.</span>
        </Link>

        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>

      <section className="auth-card">
        <div className="auth-heading">
          <span className="section-kicker">YOUR CREATOR JOURNEY STARTS HERE</span>
          <h1>Make space for your work.</h1>
          <p>Create your account and start building your creator space.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form signup-form">
          <label htmlFor="full-name">Your name</label>
          <input
            id="full-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <label htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="signup-password">Create password</label>
          <input
            id="signup-password"
            type="password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <label className="terms-row">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
            />
            <span>
              I agree to the <a href="#terms">Terms of Service</a> and{' '}
              <a href="#privacy">Privacy Policy</a>.
            </span>
          </label>

          {message && <p className="form-error">{message}</p>}

          <button type="submit" className="auth-submit">
            Continue with email <ArrowRight size={17} />
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>

      <p className="auth-footer">© 2026 PurpleMerit</p>
    </main>
  );
}

export default SignupPage;
