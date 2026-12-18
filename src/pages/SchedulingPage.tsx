
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Check,
  X,
  Video,
  Search,
  Filter,
  UserRound,
} from 'lucide-react';

type BookingStatus = 'Pending' | 'Accepted' | 'Declined';

type Booking = {
  id: number;
  name: string;
  email: string;
  service: string;
  date: string;
  time: string;
  duration: string;
  status: BookingStatus;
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

function SchedulingPage() {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('purplemerit-bookings');
      return saved ? JSON.parse(saved) : initialBookings;
    } catch {
      return initialBookings;
    }
  });

  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  function updateBooking(id: number, status: BookingStatus) {
    const updated = bookings.map((booking) =>
      booking.id === id ? { ...booking, status } : booking
    );

    setBookings(updated);
    localStorage.setItem('purplemerit-bookings', JSON.stringify(updated));
    setMessage(
      status === 'Accepted'
        ? 'Booking request accepted successfully.'
        : 'Booking request declined.'
    );
  }

  const filteredBookings = bookings.filter((booking) => {
    const matchesFilter =
      activeFilter === 'All' || booking.status === activeFilter;

    const matchesSearch =
      booking.name.toLowerCase().includes(search.toLowerCase()) ||
      booking.service.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const pendingCount = bookings.filter(
    (booking) => booking.status === 'Pending'
  ).length;

  const acceptedCount = bookings.filter(
    (booking) => booking.status === 'Accepted'
  ).length;

  const declinedCount = bookings.filter(
    (booking) => booking.status === 'Declined'
  ).length;

  return (
    <main className="scheduling-page">
      <header className="scheduling-topbar">
        <Link to="/dashboard" className="scheduling-back">
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="scheduling-brand">
          purple<span>merit</span><i>.</i>
        </div>

        <Link to="/availability" className="scheduling-calendar-link">
          <CalendarDays size={16} />
          Availability
        </Link>
      </header>

      <section className="scheduling-container">
        <div className="scheduling-heading">
          <span className="scheduling-kicker">YOUR BOOKINGS</span>
          <h1>Manage your sessions.</h1>
          <p>
            Review incoming requests and manage your upcoming creator sessions.
          </p>
        </div>

        <div className="scheduling-stats">
          <div className="scheduling-stat">
            <span>Pending requests</span>
            <strong>{pendingCount}</strong>
            <small>Awaiting your response</small>
          </div>

          <div className="scheduling-stat">
            <span>Accepted bookings</span>
            <strong>{acceptedCount}</strong>
            <small>Confirmed sessions</small>
          </div>

          <div className="scheduling-stat">
            <span>Declined requests</span>
            <strong>{declinedCount}</strong>
            <small>Requests not accepted</small>
          </div>
        </div>

        <section className="scheduling-card">
          <div className="scheduling-card-header">
            <div>
              <h2>Booking requests</h2>
              <p>Keep track of every session request.</p>
            </div>

            <span className="scheduling-total">
              {bookings.length} total
            </span>
          </div>

          <div className="scheduling-toolbar">
            <div className="scheduling-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search by name or service..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="scheduling-filter">
              <Filter size={15} />
              <select
                value={activeFilter}
                onChange={(event) => setActiveFilter(event.target.value)}
                aria-label="Filter bookings"
              >
                <option value="All">All bookings</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Declined">Declined</option>
              </select>
            </div>
          </div>

          {message && (
            <p className="scheduling-feedback" role="status">
              <Check size={15} />
              {message}
            </p>
          )}

          <div className="scheduling-booking-list">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <article className="scheduling-booking" key={booking.id}>
                  <div className="scheduling-avatar">
                    <UserRound size={21} />
                  </div>

                  <div className="scheduling-booking-main">
                    <div className="scheduling-person">
                      <h3>{booking.name}</h3>
                      <span
                        className={`booking-status status-${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <p>{booking.email}</p>

                    <strong className="scheduling-service">
                      {booking.service}
                    </strong>

                    <div className="scheduling-meta">
                      <span>
                        <CalendarDays size={14} />
                        {new Date(`${booking.date}T00:00:00`).toLocaleDateString(
                          'en-IN',
                          {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          }
                        )}
                      </span>

                      <span>
                        <Clock3 size={14} />
                        {booking.time} · {booking.duration}
                      </span>
                    </div>
                  </div>

                  <div className="scheduling-actions">
                    {booking.status === 'Pending' ? (
                      <>
                        <button
                          className="scheduling-decline"
                          onClick={() =>
                            updateBooking(booking.id, 'Declined')
                          }
                        >
                          <X size={15} />
                          Decline
                        </button>

                        <button
                          className="scheduling-accept"
                          onClick={() =>
                            updateBooking(booking.id, 'Accepted')
                          }
                        >
                          <Check size={15} />
                          Accept
                        </button>
                      </>
                    ) : (
                      <span className="scheduling-completed">
                        {booking.status === 'Accepted' ? (
                          <><Video size={15} /> Confirmed</>
                        ) : (
                          <><X size={15} /> Declined</>
                        )}
                      </span>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <div className="scheduling-empty">
                <CalendarDays size={30} />
                <h3>No bookings found</h3>
                <p>Try changing your search or selected filter.</p>
              </div>
            )}
          </div>
        </section>

        <div className="scheduling-info">
          <Clock3 size={18} />
          <p>
            Booking requests require your approval. Requests that are not
            answered within the configured expiry period may expire.
          </p>
        </div>
      </section>
    </main>
  );
}

export default SchedulingPage;
