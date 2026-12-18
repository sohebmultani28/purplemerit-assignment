
import { useState } from 'react';
import {
  MessageCircle,
  Plus,
  Zap,
  Clock3,
  CheckCircle2,
  MoreHorizontal,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';

type Automation = {
  id: number;
  name: string;
  trigger: string;
  message: string;
  active: boolean;
  replies: number;
};

const initialAutomations: Automation[] = [
  {
    id: 1,
    name: 'Welcome new followers',
    trigger: 'When someone follows you',
    message: 'Hey! Thanks for following me. I’m glad you’re here!',
    active: true,
    replies: 128,
  },
  {
    id: 2,
    name: 'Send booking link',
    trigger: 'When someone sends BOOK',
    message: 'Thanks for your interest! Here is my booking link.',
    active: true,
    replies: 86,
  },
  {
    id: 3,
    name: 'Answer pricing questions',
    trigger: 'When someone sends PRICE',
    message: 'You can explore my available sessions and pricing here.',
    active: false,
    replies: 42,
  },
];

function DMAutomationPage() {
  const [automations, setAutomations] = useState<Automation[]>(() => {
    try {
      const saved = localStorage.getItem('purplemerit-automations');
      return saved ? JSON.parse(saved) : initialAutomations;
    } catch {
      return initialAutomations;
    }
  });

  const [toast, setToast] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [ruleName, setRuleName] = useState('');
  const [trigger, setTrigger] = useState('');
  const [message, setMessage] = useState('');

  function saveAutomations(updated: Automation[]) {
    setAutomations(updated);

    try {
      localStorage.setItem(
        'purplemerit-automations',
        JSON.stringify(updated)
      );
    } catch {
      setToast('Unable to save automation.');
    }
  }

  function toggleAutomation(id: number) {
    const updated = automations.map((item) =>
      item.id === id ? { ...item, active: !item.active } : item
    );

    saveAutomations(updated);
    setToast('Automation status updated.');
  }

  function createAutomation() {
    if (!ruleName.trim() || !trigger.trim() || !message.trim()) {
      setToast('Please complete all fields.');
      return;
    }

    const newAutomation: Automation = {
      id: Date.now(),
      name: ruleName.trim(),
      trigger: trigger.trim(),
      message: message.trim(),
      active: true,
      replies: 0,
    };

    saveAutomations([...automations, newAutomation]);

    setRuleName('');
    setTrigger('');
    setMessage('');
    setShowForm(false);
    setToast('New automation created.');
  }

  return (
    <main className="dm-page">
      <header className="dm-topbar">
        <div>
          <span className="dm-kicker">CREATOR WORKSPACE</span>
          <h1>DM Automation</h1>
          <p>Build meaningful connections, even when you're away.</p>
        </div>

        <button
          className="dm-create-button"
          onClick={() => setShowForm(!showForm)}
          type="button"
        >
          <Plus size={17} />
          Create automation
        </button>
      </header>

      <section className="dm-stats">
        <article className="dm-stat-card">
          <div className="dm-stat-icon">
            <Zap size={19} />
          </div>
          <span>Active automations</span>
          <strong>{automations.filter((item) => item.active).length}</strong>
          <small>Currently running</small>
        </article>

        <article className="dm-stat-card">
          <div className="dm-stat-icon">
            <MessageCircle size={19} />
          </div>
          <span>Total conversations</span>
          <strong>
            {automations.reduce((sum, item) => sum + item.replies, 0)}
          </strong>
          <small>Across all automations</small>
        </article>

        <article className="dm-stat-card">
          <div className="dm-stat-icon">
            <Clock3 size={19} />
          </div>
          <span>Available 24/7</span>
          <strong>Always</strong>
          <small>Your rules work automatically in this demo</small>
        </article>
      </section>

      {showForm && (
        <section className="dm-form-card">
          <div className="dm-section-heading">
            <h2>Create a new automation</h2>
            <p>
              Choose a trigger and write the reply your audience will receive.
            </p>
          </div>

          <label>Automation name</label>
          <input
            value={ruleName}
            onChange={(e) => setRuleName(e.target.value)}
            placeholder="e.g. Welcome new followers"
          />

          <label>Trigger</label>
          <input
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            placeholder="e.g. When someone sends HELLO"
          />

          <label>Automatic message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            rows={4}
          />

          <div className="dm-form-actions">
            <button
              type="button"
              className="dm-cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="dm-create-button"
              onClick={createAutomation}
            >
              Save automation
            </button>
          </div>
        </section>
      )}

      <section className="dm-channel-card">
        <div className="dm-channel-icon">
          <MessageCircle size={24} />
        </div>

        <div>
          <strong>Instagram messaging</strong>
          <p>Connect your Instagram account to manage messages.</p>
        </div>

        <span className="dm-demo-status">Demo mode</span>
      </section>

      <section className="dm-automation-section">
        <div className="dm-section-heading">
          <div>
            <h2>Your automations</h2>
            <p>Manage the automatic replies you have created.</p>
          </div>

          <span>{automations.length} rules</span>
        </div>

        <div className="dm-automation-list">
          {automations.map((item) => (
            <article className="dm-automation-card" key={item.id}>
              <div className="dm-rule-icon">
                <MessageCircle size={20} />
              </div>

              <div className="dm-rule-content">
                <div className="dm-rule-title">
                  <h3>{item.name}</h3>

                  <span className={item.active ? 'dm-active' : 'dm-paused'}>
                    {item.active ? 'Active' : 'Paused'}
                  </span>
                </div>

                <p>{item.trigger}</p>

                <div className="dm-message-preview">
                  "{item.message}"
                </div>

                <small>
                  <CheckCircle2 size={13} />
                  {item.replies} conversations handled
                </small>
              </div>

              <button
                type="button"
                className="dm-toggle-button"
                onClick={() => toggleAutomation(item.id)}
                aria-label={
                  item.active ? 'Pause automation' : 'Activate automation'
                }
              >
                {item.active ? (
                  <ToggleRight size={30} />
                ) : (
                  <ToggleLeft size={30} />
                )}
              </button>
            </article>
          ))}

          {automations.length === 0 && (
            <div className="dm-empty-state">
              <MessageCircle size={28} />
              <h3>No automations yet</h3>
              <p>Create your first rule to get started.</p>
            </div>
          )}
        </div>
      </section>

      <div className="dm-note">
        <MoreHorizontal size={18} />
        <p>
          This is a frontend demo. Actual Instagram messaging requires an
          approved Meta integration and connected account.
        </p>
      </div>

      {toast && (
        <div className="dm-toast" role="status">
          {toast}
          <button type="button" onClick={() => setToast('')}>
            ×
          </button>
        </div>
      )}
    </main>
  );
}

export default DMAutomationPage;
