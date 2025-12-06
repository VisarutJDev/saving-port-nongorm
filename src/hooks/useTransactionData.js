import { useState, useEffect } from 'react';

const useTransactionData = (userId) => {
    const [transactions, setTransactions] = useState([]);
    const [balance, setBalance] = useState({ income: 0, outcome: 0, total: 0 });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userId) return;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

                // Fetch Transactions
                const txRes = await fetch(`${baseUrl}/users/${userId}/transactions`);
                if (!txRes.ok) throw new Error('Failed to fetch transactions');
                const txData = await txRes.json();

                // Fetch Balance
                const balanceRes = await fetch(`${baseUrl}/users/${userId}/balance`);
                if (!balanceRes.ok) throw new Error('Failed to fetch balance');
                const balanceData = await balanceRes.json();

                // Check if API returns matching structure, if not adapt it.
                // Assuming API returns { transactions: [...] } or just array [...]
                // and balance returns { income: X, outcome: Y, total: Z }

                // Adapting transactions if needed:
                const txList = Array.isArray(txData) ? txData : (txData.transactions || []);

                // Ensure date format is compatible? 
                // The mock data used ISO strings. If API returns something else, might need parsing.
                // For now assuming ISO strings or compatible format.

                setTransactions(txList);
                setBalance(balanceData);

            } catch (err) {
                console.error('API Error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId]);

    return { transactions, balance, loading, error };
};

export default useTransactionData;
