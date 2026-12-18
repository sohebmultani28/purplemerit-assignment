
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  CreditCard,
  Download,
  CalendarDays,
  CheckCircle2,
  Clock3,
  TrendingUp,
  IndianRupee,
  MoreHorizontal,
} from 'lucide-react';

type Transaction = {
  id: number;
  name: string;
  service: string;
  date: string;
  amount: number;
  status: 'Completed' | 'Pending';
};

const transactions: Transaction[] = [
  {
    id: 1,
    name: 'Aarav Mehta',
    service: '1:1 Consultation',
    date: '18 Dec 2026',
    amount: 1500,
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Riya Sharma',
    service: 'Strategy Session',
    date: '17 Dec 2026',
    amount: 2500,
    status: 'Completed',
  },
  {
    id: 3,
    name: 'Kabir Singh',
    service: 'Creator Mentorship',
    date: '16 Dec 2026',
    amount: 3000,
    status: 'Pending',
  },
  {
    id: 4,
    name: 'Ananya Verma',
    service: '1:1 Consultation',
    date: '14 Dec 2026',
    amount: 1500,
    status: 'Completed',
  },
  {
    id: 5,
    name: 'Meera Kapoor',
    service: 'Strategy Session',
    date: '12 Dec 2026',
    amount: 2000,
    status: 'Completed',
  },
];

function WalletPage() {
  const [filter, setFilter] = useState('All');
  const [toast, setToast] = useState('');

  const filteredTransactions =
    filter === 'All'
      ? transactions
      : transactions.filter((item) => item.status === filter);

  function handleWithdraw() {
    setToast('Payout requests will be available after payment integration.');
  }

  function handleDownload() {
    setToast('Your earnings statement is not available in this demo yet.');
  }

  return (
    <main className="wallet-page">
      <header className="wallet-topbar">
        <Link to="/dashboard" className="wallet-back-link">
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="wallet-topbar-right">
          <span>CREATOR WORKSPACE</span>
          <div className="wallet-top-avatar">C</div>
        </div>
      </header>

      <div className="wallet-content">
        <div className="wallet-heading-row">
          <div>
            <span className="section-kicker">YOUR FINANCES</span>
            <h1>Wallet & Earnings</h1>
            <p>Keep track of your income, payouts and transactions.</p>
          </div>

          <button
            type="button"
            className="wallet-download-button"
            onClick={handleDownload}
          >
            <Download size={16} />
            Download statement
          </button>
        </div>

        <section className="wallet-summary-grid">
          <article className="wallet-balance-card">
            <div className="wallet-card-top">
              <span>Total earnings</span>
              <div className="wallet-card-icon">
                <Wallet size={19} />
              </div>
            </div>

            <h2>₹12,450</h2>

            <div className="wallet-growth">
              <TrendingUp size={15} />
              <span>8.5% higher this month</span>
            </div>

            <div className="wallet-balance-footer">
              <span>Lifetime creator earnings</span>
              <span>December 2026</span>
            </div>
          </article>

          <article className="wallet-summary-card">
            <div className="wallet-card-top">
              <span>Available balance</span>
              <div className="wallet-light-icon">
                <IndianRupee size={18} />
              </div>
            </div>

            <h2>₹8,450</h2>
            <p>Ready for your next payout.</p>

            <button
              type="button"
              className="wallet-withdraw-button"
              onClick={handleWithdraw}
            >
              Withdraw funds <ArrowUpRight size={16} />
            </button>
          </article>

          <article className="wallet-summary-card">
            <div className="wallet-card-top">
              <span>Pending payouts</span>
              <div className="wallet-light-icon pending-icon">
                <Clock3 size={18} />
              </div>
            </div>

            <h2>₹4,000</h2>
            <p>Currently being processed.</p>

            <div className="wallet-pending-note">
              <Clock3 size={14} />
              <span>Processing</span>
            </div>
          </article>
        </section>

        <section className="wallet-middle-grid">
          <article className="wallet-panel wallet-overview-panel">
            <div className="wallet-panel-heading">
              <div>
                <h2>Earnings overview</h2>
                <p>Your income at a glance.</p>
              </div>

              <button
                type="button"
                className="wallet-period-button"
                onClick={() => setToast('Showing December 2026 overview.')}
              >
                <CalendarDays size={15} />
                This month
              </button>
            </div>

            <div className="wallet-chart-total">
              <strong>₹12,450</strong>
              <span>December earnings</span>
            </div>

            <div className="wallet-chart">
              <div className="wallet-chart-grid">
                {[25, 45, 35, 65, 48, 80, 58, 92, 70, 100, 78, 88].map(
                  (height, index) => (
                    <div className="wallet-chart-column" key={index}>
                      <div
                        className="wallet-chart-bar"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  )
                )}
              </div>

              <div className="wallet-chart-labels">
                <span>01 Dec</span>
                <span>05 Dec</span>
                <span>10 Dec</span>
                <span>15 Dec</span>
                <span>20 Dec</span>
                <span>31 Dec</span>
              </div>
            </div>
          </article>

          <article className="wallet-panel payout-panel">
            <div className="wallet-panel-heading">
              <div>
                <h2>Payout method</h2>
                <p>Where your earnings go.</p>
              </div>

              <div className="wallet-payout-icon">
                <CreditCard size={19} />
              </div>
            </div>

            <div className="wallet-bank-card">
              <div className="wallet-bank-top">
                <span>PRIMARY ACCOUNT</span>
                <CheckCircle2 size={17} />
              </div>

              <strong>Bank account</strong>
              <span>•••• •••• •••• 4582</span>
              <small>Account holder: Creator Name</small>
            </div>

            <button
              type="button"
              className="wallet-manage-button"
              onClick={() =>
                setToast('Payout method management will be available soon.')
              }
            >
              Manage payout method <ArrowUpRight size={15} />
            </button>
          </article>
        </section>

        <section className="wallet-panel wallet-transactions-panel">
          <div className="wallet-panel-heading wallet-transactions-heading">
            <div>
              <h2>Recent transactions</h2>
              <p>Track payments received from your sessions.</p>
            </div>

            <button
              type="button"
              className="wallet-more-button"
              onClick={handleDownload}
              aria-label="More transaction options"
            >
              <MoreHorizontal size={21} />
            </button>
          </div>

          <div className="wallet-filters">
            {['All', 'Completed', 'Pending'].map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? 'active' : ''}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="wallet-table-wrap">
            <table className="wallet-table">
              <thead>
                <tr>
                  <th>CLIENT</th>
                  <th>SERVICE</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <div className="wallet-client">
                        <div className="wallet-client-avatar">
                          {transaction.name.charAt(0)}
                        </div>
                        <strong>{transaction.name}</strong>
                      </div>
                    </td>

                    <td>{transaction.service}</td>
                    <td>{transaction.date}</td>

                    <td>
                      <strong className="wallet-amount">
                        +₹{transaction.amount.toLocaleString('en-IN')}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`wallet-transaction-status ${transaction.status.toLowerCase()}`}
                      >
                        {transaction.status === 'Completed' ? (
                          <ArrowDownLeft size={13} />
                        ) : (
                          <Clock3 size={13} />
                        )}
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <p className="wallet-empty-state">
                No transactions found.
              </p>
            )}
          </div>

          <div className="wallet-table-footer">
            <span>Showing {filteredTransactions.length} transactions</span>
            <span>All amounts in INR (₹)</span>
          </div>
        </section>

        <div className="wallet-info-note">
          <CheckCircle2 size={18} />
          <p>
            Your earnings are displayed in Indian Rupees. Payment processing
            and withdrawals will be enabled once the payment gateway is
            connected.
          </p>
        </div>
      </div>

      {toast && (
        <div className="wallet-toast" role="status">
          <CheckCircle2 size={17} />
          {toast}
          <button type="button" onClick={() => setToast('')}>
            ×
          </button>
        </div>
      )}
    </main>
  );
}

export default WalletPage;
