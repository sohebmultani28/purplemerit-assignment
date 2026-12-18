
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Copy,
  Plus,
  Save,
  Trash2,
  Check,
} from 'lucide-react';

type TimeSlot = {
  id: number;
  start: string;
  end: string;
};

type DaySchedule = {
  day: string;
  enabled: boolean;
  slots: TimeSlot[];
};

const initialSchedule: DaySchedule[] = [
  { day: 'Monday', enabled: true, slots: [{ id: 1, start: '09:00', end: '12:00' }, { id: 2, start: '14:00', end: '18:00' }] },
  { day: 'Tuesday', enabled: true, slots: [{ id: 3, start: '09:00', end: '12:00' }, { id: 4, start: '14:00', end: '18:00' }] },
  { day: 'Wednesday', enabled: true, slots: [{ id: 5, start: '09:00', end: '17:00' }] },
  { day: 'Thursday', enabled: true, slots: [{ id: 6, start: '09:00', end: '17:00' }] },
  { day: 'Friday', enabled: true, slots: [{ id: 7, start: '10:00', end: '16:00' }] },
  { day: 'Saturday', enabled: false, slots: [] },
  { day: 'Sunday', enabled: false, slots: [] },
];

function AvailabilityPage() {
  const [schedule, setSchedule] = useState<DaySchedule[]>(() => {
    try {
      const saved = localStorage.getItem('purplemerit-availability');
      return saved ? JSON.parse(saved) : initialSchedule;
    } catch {
      return initialSchedule;
    }
  });

  const [buffer, setBuffer] = useState('15');
  const [notice, setNotice] = useState('24');
  const [advance, setAdvance] = useState('30');
  const [approval, setApproval] = useState(true);
  const [expiry, setExpiry] = useState('48');
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    const savedRules = localStorage.getItem('purplemerit-booking-rules');

    if (savedRules) {
      try {
        const rules = JSON.parse(savedRules);
        setBuffer(rules.buffer || '15');
        setNotice(rules.notice || '24');
        setAdvance(rules.advance || '30');
        setApproval(rules.approval ?? true);
        setExpiry(rules.expiry || '48');
      } catch {
        // Keep the default booking rules.
      }
    }
  }, []);

  function updateDay(index: number, updates: Partial<DaySchedule>) {
    setSchedule((current) =>
      current.map((item, i) =>
        i === index ? { ...item, ...updates } : item
      )
    );
    setSavedMessage('');
  }

  function addSlot(index: number) {
    const newSlot = {
      id: Date.now(),
      start: '09:00',
      end: '17:00',
    };

    updateDay(index, {
      slots: [...schedule[index].slots, newSlot],
      enabled: true,
    });
  }

  function updateSlot(
    dayIndex: number,
    slotId: number,
    field: 'start' | 'end',
    value: string
  ) {
    const updatedSlots = schedule[dayIndex].slots.map((slot) =>
      slot.id === slotId ? { ...slot, [field]: value } : slot
    );

    updateDay(dayIndex, { slots: updatedSlots });
  }

  function removeSlot(dayIndex: number, slotId: number) {
    const updatedSlots = schedule[dayIndex].slots.filter(
      (slot) => slot.id !== slotId
    );

    updateDay(dayIndex, {
      slots: updatedSlots,
      enabled: updatedSlots.length > 0,
    });
  }

  function copyMonday() {
    const mondaySlots = schedule[0].slots;

    setSchedule((current) =>
      current.map((day, index) =>
        index === 0
          ? day
          : {
              ...day,
              enabled: schedule[0].enabled,
              slots: mondaySlots.map((slot) => ({
                ...slot,
                id: Date.now() + index + slot.id,
              })),
            }
      )
    );

    setSavedMessage('Monday schedule copied to all other days.');
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        'purplemerit-availability',
        JSON.stringify(schedule)
      );

      localStorage.setItem(
        'purplemerit-booking-rules',
        JSON.stringify({
          buffer,
          notice,
          advance,
          approval,
          expiry,
        })
      );

      setSavedMessage('Your availability and booking rules have been saved.');
    } catch {
      setSavedMessage('Unable to save your settings. Please try again.');
    }
  }

  return (
    <main className="availability-page">
      <header className="availability-topbar">
        <Link to="/dashboard" className="availability-back">
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="availability-brand">
          purple<span>merit</span><i>.</i>
        </div>

        <button className="availability-save" onClick={saveSettings}>
          <Save size={15} />
          Save changes
        </button>
      </header>

      <section className="availability-container">
        <div className="availability-heading">
          <span className="availability-kicker">YOUR CALENDAR SETTINGS</span>
          <h1>Set your availability.</h1>
          <p>
            Choose the hours you're available for calls. Your audience
            can only book within these time slots.
          </p>
        </div>

        <div className="availability-layout">
          <section className="availability-card">
            <div className="availability-card-heading">
              <div>
                <span className="availability-heading-icon">
                  <CalendarDays size={19} />
                </span>
                <h2>Weekly hours</h2>
                <p>Set your regular availability for each day.</p>
              </div>

              <button
                className="availability-copy-button"
                onClick={copyMonday}
              >
                <Copy size={14} />
                Copy Monday
              </button>
            </div>

            <div className="availability-days">
              {schedule.map((day, index) => (
                <div className="availability-day" key={day.day}>
                  <div className="availability-day-name">
                    <label className="availability-switch">
                      <input
                        type="checkbox"
                        checked={day.enabled}
                        onChange={(event) =>
                          updateDay(index, {
                            enabled: event.target.checked,
                          })
                        }
                      />
                      <span className="availability-switch-track" />
                    </label>

                    <strong>{day.day}</strong>
                  </div>

                  <div className="availability-slots">
                    {day.enabled ? (
                      <>
                        {day.slots.map((slot) => (
                          <div className="availability-time-slot" key={slot.id}>
                            <input
                              type="time"
                              value={slot.start}
                              onChange={(event) =>
                                updateSlot(
                                  index,
                                  slot.id,
                                  'start',
                                  event.target.value
                                )
                              }
                            />

                            <span>to</span>

                            <input
                              type="time"
                              value={slot.end}
                              onChange={(event) =>
                                updateSlot(
                                  index,
                                  slot.id,
                                  'end',
                                  event.target.value
                                )
                              }
                            />

                            <button
                              className="availability-remove"
                              onClick={() => removeSlot(index, slot.id)}
                              aria-label={`Remove ${day.day} time slot`}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}

                        <button
                          className="availability-add-slot"
                          onClick={() => addSlot(index)}
                        >
                          <Plus size={13} />
                          Add time slot
                        </button>
                      </>
                    ) : (
                      <span className="availability-unavailable">
                        Unavailable
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="availability-note">
              <Clock3 size={15} />
              Times are shown in your local timezone.
            </div>
          </section>

          <aside className="availability-side">
            <section className="availability-card rules-card">
              <div className="availability-card-heading">
                <div>
                  <span className="availability-heading-icon">
                    <Clock3 size={19} />
                  </span>
                  <h2>Booking rules</h2>
                  <p>Control how people book your time.</p>
                </div>
              </div>

              <div className="rule-field">
                <label htmlFor="buffer-time">Buffer between calls</label>
                <div className="rule-input-wrap">
                  <select
                    id="buffer-time"
                    value={buffer}
                    onChange={(event) => setBuffer(event.target.value)}
                  >
                    <option value="0">No buffer</option>
                    <option value="5">5 minutes</option>
                    <option value="10">10 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                  </select>
                </div>
              </div>

              <div className="rule-field">
                <label htmlFor="notice-time">Minimum notice</label>
                <div className="rule-input-wrap">
                  <select
                    id="notice-time"
                    value={notice}
                    onChange={(event) => setNotice(event.target.value)}
                  >
                    <option value="2">2 hours</option>
                    <option value="6">6 hours</option>
                    <option value="12">12 hours</option>
                    <option value="24">24 hours</option>
                    <option value="48">48 hours</option>
                  </select>
                </div>
              </div>

              <div className="rule-field">
                <label htmlFor="advance-time">Booking window</label>
                <div className="rule-input-wrap">
                  <select
                    id="advance-time"
                    value={advance}
                    onChange={(event) => setAdvance(event.target.value)}
                  >
                    <option value="7">7 days ahead</option>
                    <option value="14">14 days ahead</option>
                    <option value="30">30 days ahead</option>
                    <option value="60">60 days ahead</option>
                    <option value="90">90 days ahead</option>
                  </select>
                </div>
              </div>

              <div className="rule-divider" />

              <label className="availability-approval">
                <span>
                  <strong>Require approval</strong>
                  <small>Review every booking request first.</small>
                </span>

                <input
                  type="checkbox"
                  checked={approval}
                  onChange={(event) => setApproval(event.target.checked)}
                />
                <span className="approval-check">
                  <Check size={13} />
                </span>
              </label>

              <div className="rule-field expiry-field">
                <label htmlFor="expiry-time">Request expires after</label>
                <div className="rule-input-wrap">
                  <select
                    id="expiry-time"
                    value={expiry}
                    onChange={(event) => setExpiry(event.target.value)}
                  >
                    <option value="2">2 hours</option>
                    <option value="12">12 hours</option>
                    <option value="24">24 hours</option>
                    <option value="48">48 hours</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="availability-info-card">
              <span>GOOD TO KNOW</span>
              <h3>Your calendar, your rules.</h3>
              <p>
                Changes to your availability only affect new booking
                requests. Already confirmed calls will stay booked.
              </p>
              <div className="availability-info-link">
                Learn how scheduling works <ArrowRight size={14} />
              </div>
            </div>
          </aside>
        </div>

        {savedMessage && (
          <p className="availability-feedback" role="status">
            <Check size={16} />
            {savedMessage}
          </p>
        )}

        <div className="availability-bottom">
          <span>Changes are saved only when you select Save changes.</span>
          <button onClick={saveSettings}>
            <Save size={15} />
            Save availability
          </button>
        </div>
      </section>
    </main>
  );
}

export default AvailabilityPage;
