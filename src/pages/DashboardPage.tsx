
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  Clock3,
  Wallet,
  MessageCircle,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  ArrowRight,
  Check,
  X,
  ExternalLink,
  Menu,
  Plus,
  Video,
  LogOut,
} from 'lucide-react';

type Booking = {
  id: number;
  name: string;
  email: string;
  service: string;
  date: string;
  time: string;
  duration: string;
  status: 'Pending' | 'Accepted' | 'Declined';
};

const initialBookings: Booking[] = [
  {
    id: 1,
    name: 'Aarav Mehta',
    email: 'aarav@example.com',
    service: '1:1 Consultation',
    date: '2026-12-19',
    time: '10:00 AM',
    duration: '30 min',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Riya Sharma',
    email: 'riya@example.com',
    service: 'Strategy Session',
    date: '2026-12-20',
    time: '12:30 PM',
    duration: '45 min',
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Kabir Singh',
    email: 'kabir@example.com',
    service: 'Creator Mentorship',
    date: '2026-12-21',
    time: '03:00 PM',
    duration: '60 min',
    status: 'Accepted',
  },
  {
    id: 4,
    name: 'Ananya Verma',
    email: 'ananya@example.com',
    service: '1:1 Consultation',
    date: '2026-12-22',
    time: '11:00 AM',
    duration: '30 min',
    status: 'Declined',
  },
];

function DashboardPage() {
  const navigate = useNavigate();

  const profile = JSON.parse(
    localStorage.getItem('purplemerit-profile') || '{}'
  );

  const [activeNav, setActiveNav] = useState('Overview');
  const [mobileMenu, setMobileMenu] = useState(false);

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('purplemerit-bookings');

      if (saved) {
        return JSON.parse(saved);
      }

      localStorage.setItem(
        'purplemerit-bookings',
        JSON.stringify(initialBookings)
      );

      return initialBookings;
    } catch {
      return initialBookings;
    }
  });

  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(''), 2500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    function syncBookings() {
      try {
        const saved = localStorage.getItem('purplemerit-bookings');

        if (saved) {
          setBookings(JSON.parse(saved));
        }
      } catch {
        setToast('Unable to load booking updates.');
      }
    }

    window.addEventListener('storage', syncBookings);

    return () => {
      window.removeEventListener('storage', syncBookings);
    };
  }, []);

  function updateBooking(
    id: number,
    status: 'Accepted' | 'Declined'
  ) {
    const updated = bookings.map((booking) =>
      booking.id === id ? { ...booking, status } : booking
    );

    setBookings(updated);

    try {
      localStorage.setItem(
        'purplemerit-bookings',
        JSON.stringify(updated)
      );
    } catch {
      setToast('Unable to save booking update.');
      return;
    }

    setToast(
      status === 'Accepted'
        ? 'Booking request accepted.'
        : 'Booking request declined.'
    );
  }

  function handleLogout() {
    localStorage.removeItem('purplemerit-logged-in');
    navigate('/login', { replace: true });
  }

  const pendingCount = bookings.filter(
    (booking) => booking.status === 'Pending'
  ).length;

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Scheduling', icon: CalendarDays },
    { label: 'Availability', icon: Clock3 },
    { label: 'Wallet & Earnings', icon: Wallet },
    { label: 'DM Automation', icon: MessageCircle },
  ];

  return (
    <main className="dashboard-page">
      <aside className={`dashboard-sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <Link to="/" className="brand-logo dashboard-brand">
          purple<span>merit</span><span className="brand-dot">.</span>
        </Link>

        <div className="dashboard-profile">
          <div className="dashboard-avatar">
            {profile.photo ? (
              <img src={profile.photo} alt="Creator profile" />
            ) : (
              (profile.name || 'C').charAt(0).toUpperCase()
            )}
          </div>

          <div>
            <strong>{profile.name || 'Creator Name'}</strong>
            <span>@{profile.username || 'creator'}</span>
          </div>
        </div>

        <span className="sidebar-label">WORKSPACE</span>

        <nav className="dashboard-nav">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                className={`dashboard-nav-item ${
                  activeNav === item.label ? 'active' : ''
                }`}
                onClick={() => {
                  if (item.label === 'Availability') {
                    navigate('/availability');
                    return;
                  }

                  if (item.label === 'Scheduling') {
                    navigate('/scheduling');
                    return;
                  }

                  if (item.label === 'Wallet & Earnings') {
                    navigate('/wallet');
                    return;
                   }


                   if (item.label === 'DM Automation') {
                    navigate('/dm-automation');
                    return;
                     }



                  setActiveNav(item.label);
                  setMobileMenu(false);
                }}
              >
                <Icon size={17} />
                <span>{item.label}</span>

                {item.label === 'Scheduling' && pendingCount > 0 && (
                  <small>{pendingCount}</small>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="dashboard-nav-item"
            onClick={() => setToast('Settings will be available soon.')}
          >
            <Settings size={17} />
            <span>Settings</span>
          </button>

          <button
            type="button"
            className="dashboard-nav-item"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            <span>Log out</span>
          </button>

          <div className="sidebar-help">
            <span>NEED A HAND?</span>
            <strong>We're here to help.</strong>
            <a href="mailto:support@purplemerit.com">
              Contact support <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </aside>

      {mobileMenu && (
        <button
          type="button"
          className="dashboard-overlay"
          aria-label="Close menu"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            type="button"
            className="dashboard-mobile-toggle"
            onClick={() => setMobileMenu(true)}
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          <div className="dashboard-breadcrumb">
            Workspace <span>/</span> {activeNav}
          </div>

          <div className="dashboard-top-actions">
            <button
              type="button"
              className="dashboard-icon-button"
              aria-label="Search"
              onClick={() => setToast('Search is coming soon.')}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              className="dashboard-icon-button notification-button"
              aria-label="Notifications"
              onClick={() =>
                setToast(`You have ${pendingCount} pending requests.`)
              }
            >
              <Bell size={18} />
              {pendingCount > 0 && <span />}
            </button>

            <div className="topbar-avatar">
              {profile.name
                ? profile.name.charAt(0).toUpperCase()
                : 'C'}
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="dashboard-welcome-row">
            <div>
              <span className="section-kicker">YOUR CREATOR SPACE</span>
              <h1>
                Good to see you, {profile.name?.split(' ')[0] || 'Creator'}.
              </h1>
              <p>Here's what's happening with your creator business.</p>
            </div>

            <button
              type="button"
              className="dashboard-share-button"
              onClick={() => {
                const url = `https://creators.app/${profile.username || 'yourname'}`;
                navigator.clipboard?.writeText(url);
                setToast('Website link copied.');
              }}
            >
              <ExternalLink size={15} />
              Share your website
            </button>
          </div>

          <section className="dashboard-stats">
            <article className="stat-card">
              <div className="stat-top">
                <span>Total bookings</span>
                <CalendarDays size={18} />
              </div>
              <strong>{bookings.length}</strong>
              <small className="stat-positive">
                <ArrowUpRight size={13} /> All booking requests
              </small>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Pending requests</span>
                <Clock3 size={18} />
              </div>
              <strong>{pendingCount}</strong>
              <small>Awaiting your approval</small>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Total earnings</span>
                <Wallet size={18} />
              </div>
              <strong>₹12,450</strong>
              <small className="stat-positive">
                <ArrowUpRight size={13} /> 8.5% this month
              </small>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Profile views</span>
                <Video size={18} />
              </div>
              <strong>1,284</strong>
              <small className="stat-positive">
                <ArrowUpRight size={13} /> 18% this month
              </small>
            </article>
          </section>

          <section className="dashboard-main-grid">
            <div className="dashboard-panel booking-panel">
              <div className="panel-heading">
                <div>
                  <h2>Booking requests</h2>
                  <p>Review and manage your incoming requests.</p>
                </div>

                <span className="pending-badge">
                  {pendingCount} pending
                </span>
              </div>

              <div className="booking-list">
                {bookings.slice(0, 4).map((booking) => (
                  <article className="booking-row" key={booking.id}>
                    <div className="booking-person-avatar">
                      {booking.name.charAt(0)}
                    </div>

                    <div className="booking-person-info">
                      <strong>{booking.name}</strong>
                      <span>{booking.service}</span>
                      <small>
                        {new Date(`${booking.date}T00:00:00`).toLocaleDateString(
                          'en-IN',
                          {
                            day: 'numeric',
                            month: 'short',
                          }
                        )} · {booking.time} · {booking.duration}
                      </small>
                    </div>

                    <div className="booking-actions">
                      {booking.status === 'Pending' ? (
                        <>
                          <button
                            type="button"
                            className="booking-decline"
                            onClick={() =>
                              updateBooking(booking.id, 'Declined')
                            }
                            aria-label={`Decline ${booking.name}'s request`}
                          >
                            <X size={15} />
                          </button>

                          <button
                            type="button"
                            className="booking-accept"
                            onClick={() =>
                              updateBooking(booking.id, 'Accepted')
                            }
                          >
                            <Check size={14} /> Accept
                          </button>
                        </>
                      ) : (
                        <span className={`booking-status ${booking.status.toLowerCase()}`}>
                          {booking.status === 'Accepted' ? (
                            <Check size={13} />
                          ) : (
                            <X size={13} />
                          )}
                          {booking.status}
                        </span>
                      )}
                    </div>
                  </article>
                ))}

                {bookings.length === 0 && (
                  <p className="empty-bookings">
                    No booking requests yet.
                  </p>
                )}
              </div>

              <button
                type="button"
                className="panel-footer-link"
                onClick={() => navigate('/scheduling')}
              >
                View all requests <ArrowRight size={14} />
              </button>
            </div>

            <aside className="dashboard-panel upcoming-panel">
              <div className="panel-heading">
                <div>
                  <h2>Upcoming calls</h2>
                  <p>Your next scheduled sessions.</p>
                </div>
                <CalendarDays size={18} />
              </div>

              {bookings
                .filter((booking) => booking.status === 'Accepted')
                .slice(0, 3)
                .map((booking) => (
                  <div className="upcoming-call" key={booking.id}>
                    <div className="call-time">{booking.time}</div>
                    <div className="call-detail">
                      <strong>{booking.name}</strong>
                      <span>{booking.duration} session</span>
                    </div>
                  </div>
                ))}

              {bookings.filter((booking) => booking.status === 'Accepted').length === 0 && (
                <p className="empty-bookings">
                  No confirmed calls yet.
                </p>
              )}

              <button
                type="button"
                className="panel-footer-link"
                onClick={() => navigate('/scheduling')}
              >
                Open calendar <ArrowRight size={14} />
              </button>
            </aside>
          </section>

          <section className="dashboard-bottom-grid">
            <div className="dashboard-panel website-card">
              <div className="website-card-icon">
                <ExternalLink size={20} />
              </div>

              <div className="website-card-info">
                <span>YOUR PERSONAL WEBSITE</span>
                <strong>
                  creators.app/{profile.username || 'yourname'}
                </strong>
                <small>Your creator space is ready to share.</small>
              </div>

              <button
                type="button"
                onClick={() => {
                  const url = `https://creators.app/${profile.username || 'yourname'}`;
                  navigator.clipboard?.writeText(url);
                  setToast('Website link copied.');
                }}
              >
                Copy link
              </button>
            </div>

            <div className="dashboard-panel quick-action-card">
              <div>
                <span>QUICK ACTION</span>
                <h3>Set your availability</h3>
                <p>Let people know when they can book a session.</p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/availability')}
                aria-label="Set availability"
              >
                <Plus size={19} />
              </button>
            </div>
          </section>
        </div>
      </section>

      {toast && (
        <div className="dashboard-toast" role="status">
          <Check size={16} /> {toast}
        </div>
      )}
    </main>
  );
}

export default DashboardPage;
