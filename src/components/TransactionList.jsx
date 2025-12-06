import React from 'react';
import { format, parseISO } from 'date-fns';
import {
    ShoppingBag,
    Home,
    Utensils,
    Briefcase,
    Film,
    Zap,
    TrendingUp,
    DollarSign,
    Coffee
} from 'lucide-react';

const getCategoryIcon = (category) => {
    switch (category) {
        case 'Housing': return <Home size={20} />;
        case 'Food': return <Utensils size={20} />;
        case 'Freelance': return <Briefcase size={20} />;
        case 'Entertainment': return <Film size={20} />;
        case 'Utilities': return <Zap size={20} />;
        case 'Investment': return <TrendingUp size={20} />;
        case 'Salary': return <DollarSign size={20} />;
        default: return <ShoppingBag size={20} />;
    }
};

const getCategoryColor = (category) => {
    return '#F1F5F9'; // Slate 100
};

const TransactionList = ({ transactions = [] }) => {
    // Sort transactions by date desc
    const sortedTransactions = [...transactions].sort((a, b) => {
        const dateA = a.date ? new Date(a.date) : new Date();
        const dateB = b.date ? new Date(b.date) : new Date();
        return dateB - dateA;
    });

    if (sortedTransactions.length === 0) {
        return (
            <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="text-center py-8 text-muted">
                    No transactions found.
                </div>
            </div>
        )
    }

    return (
        <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex-between mb-4">
                <h3 className="text-lg">Recent Transactions</h3>
                <button className="btn text-sm text-primary font-medium" style={{ padding: '0.25rem 0.5rem' }}>
                    View All
                </button>
            </div>

            <div className="transaction-list">
                {sortedTransactions.map((t, index) => (
                    <div key={t.id || index} className="flex-between py-3 border-b last:border-0" style={{ borderBottomColor: '#F1F5F9' }}>
                        <div className="flex-center gap-3">
                            <div
                                className="flex-center rounded-full"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    backgroundColor: getCategoryColor(t.category),
                                    color: '#475569' // Slate 600
                                }}
                            >
                                {getCategoryIcon(t.category)}
                            </div>
                            <div>
                                <div className="font-medium text-main">{t.name}</div>
                                <div className="text-xs text-muted">
                                    {t.date ? format(parseISO(t.date), 'MMM d, h:mm a') : 'Unknown Date'}
                                </div>
                            </div>
                        </div>
                        <div className={`font-semibold ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                            {t.type === 'income' ? '+' : '-'}{t.amount ? t.amount.toLocaleString() : '0'}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TransactionList;
