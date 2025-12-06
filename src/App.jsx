import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import PieChartSection from './components/PieChartSection';
import TransactionList from './components/TransactionList';
import useLiff from './hooks/useLiff';
import useTransactionData from './hooks/useTransactionData';
import './App.css';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { liffProfile, isLoggedIn, loading: liffLoading, liffError } = useLiff();
  const { transactions, balance, loading: dataLoading, error: dataError } = useTransactionData(liffProfile?.userId);

  // Derive category data for the Pie Chart from transactions
  const categoryData = useMemo(() => {
    const categories = {};
    if (!transactions) return { labels: [], data: [] };

    transactions.forEach(t => {
      if (t.type === 'outcome') {
        const catName = t.category || 'Other';
        if (!categories[catName]) {
          categories[catName] = 0;
        }
        categories[catName] += t.amount || 0;
      }
    });

    return {
      labels: Object.keys(categories),
      data: Object.values(categories),
    };
  }, [transactions]);

  if (liffLoading) {
    return (
      <div className="flex-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted">Initializing LIFF...</p>
        </div>
      </div>
    );
  }

  if (liffError) {
    return (
      <div className="flex-center justify-center h-screen px-4">
        <div className="text-center">
          <h2 className="text-xl text-danger font-bold mb-2">LIFF Initialization Error</h2>
          <p className="text-muted mb-4">{liffError}</p>
          <p className="text-sm text-slate-400">Please make sure you have configured VITE_LIFF_ID.</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="flex-center justify-center h-screen">
        <p className="text-muted">Logging in...</p>
      </div>
    )
  }

  return (
    <div className="container">
      {/* Header / Month Selector */}
      <header className="flex-between mb-6 pt-2">
        <div>
          <h1 className="text-xl text-main">{liffProfile?.displayName || 'My Wallet'}</h1>
          <p className="text-sm text-muted">Track your expenses</p>
        </div>
        <div className="flex-center gap-2 bg-white rounded-full px-3 py-1.5 shadow-sm border border-slate-100">
          <button className="text-muted hover:text-primary transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div className="flex-center gap-2 text-sm font-medium min-w-[100px] justify-center">
            <Calendar size={16} className="text-primary" />
            {format(currentDate, 'MMMM yyyy')}
          </div>
          <button className="text-muted hover:text-primary transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </header>

      <main>
        {dataLoading && transactions.length === 0 ? (
          <div className="py-12 text-center text-muted">Loading data...</div>
        ) : (
          <>
            {dataError && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                Error loading data: {dataError}
              </div>
            )}
            <section className="mb-6">
              <PieChartSection
                balance={balance?.total || 0} // Assuming API api might not return total directly or calc it
                income={balance?.income || 0}
                outcome={balance?.outcome || 0}
                categoryData={categoryData}
              />
            </section>

            <section>
              <TransactionList transactions={transactions} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
