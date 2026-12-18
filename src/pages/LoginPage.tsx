
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';

type LoginStep = 'email' | 'password' | 'forgot' | 'sent';

type StoredUser = {
  name: string;
  email: string;
  password: string;
};

function LoginPage() {
  const [step, setStep] = useState<LoginStep>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  function continueWithEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    const savedUser = localStorage.getItem('purplemerit-user');

    if (!savedUser) {
      setError('No account found. Please create an account first.');
      return;
    }

    const user: StoredUser = JSON.parse(savedUser);

    if (user.email.toLowerCase() !== email.trim().toLowerCase()) {
      setError('No account found with this email address.');
      return;
    }

    setStep('password');
  }

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }

    const savedUser = localStorage.getItem('purplemerit-user');

    if (!savedUser) {
      setError('Account not found. Please sign up first.');
      setStep('email');
      return;
    }

    const user: StoredUser = JSON.parse(savedUser);

    if (user.password !== password) {
      setError('Incorrect password. Please try again.');
      return;
    }

    localStorage.setItem('purplemerit-logged-in', 'true');
    navigate('/dashboard');
  }

  function sendResetLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    setError(
      'Password reset is a frontend demo. Please use your registered password.'
    );
  }

  function goBack() {
    setError('');
    setPassword('');
    setStep('email');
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
        {step !== 'email' && step !== 'sent' && (
          <button type="button" className="text-button" onClick={goBack}>
            <ArrowLeft size={15} /> Back
          </button>
        )}

        {step === 'email' && (
          <>
            <div className="auth-heading">
              <span className="section-kicker">WELCOME TO PURPLEMERIT</span>
              <h1>Sign in to your space.</h1>
              <p>Enter your email address to continue to your creator account.</p>
            </div>

            <div className="auth-divider">
              <span>CONTINUE WITH EMAIL</span>
            </div>

            <form className="auth-form" onSubmit={continueWithEmail}>
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="auth-submit">
                Continue with email <ArrowRight size={17} />
              </button>
            </form>

            <p className="auth-switch">
              New to PurpleMerit? <Link to="/signup">Create an account</Link>
            </p>
          </>
        )}

        {step === 'password' && (
          <>
            <div className="auth-heading">
              <span className="section-kicker">WELCOME BACK</span>
              <h1>Good to see you again.</h1>
              <p>Enter your password to continue.</p>
            </div>

            <div className="email-option">
              <Mail size={17} />
              <span>{email}</span>
            </div>

            <form className="auth-form" onSubmit={signIn}>
              <label htmlFor="login-password">Password</label>

              <div className="password-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="password-label-row">
                <span />
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setError('');
                    setStep('forgot');
                  }}
                >
                  Forgot password?
                </button>
              </div>

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="auth-submit">
                Sign in <ArrowRight size={17} />
              </button>
            </form>
          </>
        )}

        {step === 'forgot' && (
          <>
            <div className="auth-heading">
              <span className="section-kicker">ACCOUNT RECOVERY</span>
              <h1>Forgot your password?</h1>
              <p>
                Enter the email address linked to your account.
                We'll help you get back in.
              </p>
            </div>

            <form className="auth-form" onSubmit={sendResetLink}>
              <label htmlFor="reset-email">Email address</label>
              <input
                id="reset-email"
                type="email"
                value={email}
                placeholder="you@example.com"
                onChange={(event) => setEmail(event.target.value)}
              />

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="auth-submit">
                Send reset link <ArrowRight size={17} />
              </button>
            </form>
          </>
        )}

        {step === 'sent' && (
          <div className="auth-heading">
            <span className="section-kicker">CHECK YOUR INBOX</span>
            <h1>You're one step away.</h1>
            <p>
              This is a frontend demo. A real password reset email requires
              backend integration.
            </p>

            <button
              type="button"
              className="auth-submit"
              onClick={() => setStep('email')}
            >
              Back to sign in <ArrowRight size={17} />
            </button>
          </div>
        )}
      </section>

      <p className="auth-footer">© 2026 PurpleMerit</p>
    </main>
  );
}

export default LoginPage;
