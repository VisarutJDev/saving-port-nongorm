import React, { useMemo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChartSection = ({ balance, income, outcome, categoryData }) => {

    // Fallback if data is missing
    const chartData = {
        labels: categoryData?.labels || [],
        datasets: [
            {
                data: categoryData?.data || [],
                backgroundColor: [
                    '#4F46E5', // Indigo
                    '#10B981', // Emerald
                    '#F59E0B', // Amber
                    '#EF4444', // Red
                    '#8B5CF6', // Violet
                    '#EC4899', // Pink
                    '#06B6D4', // Cyan
                ],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const options = {
        cutout: '70%',
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        family: "'Inter', sans-serif",
                        size: 12,
                    },
                    color: '#64748B', // Slate 500
                },
            },
            tooltip: {
                backgroundColor: '#1E293B',
                padding: 12,
                cornerRadius: 8,
                callbacks: {
                    label: (context) => {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        const total = context.chart._metasets[context.datasetIndex].total;
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) + '%' : '0%';
                        return ` ${label}: ${value.toLocaleString()} (${percentage})`;
                    }
                }
            }
        },
        maintainAspectRatio: false,
    };

    const currentBalance = (income || 0) - (outcome || 0);

    return (
        <div className="card animate-fade-in">
            <div className="text-center mb-4">
                <h2 className="text-muted text-sm uppercase tracking-wider font-semibold">Monthly Balance</h2>
                <div className="text-xl mt-1">
                    <span className={currentBalance >= 0 ? 'text-success' : 'text-danger'}>
                        {currentBalance >= 0 ? '+' : ''}{currentBalance.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted ml-1">THB</span>
                </div>
                <div className="flex-center gap-4 mt-2 text-sm">
                    <div className="text-success">
                        <span className="block text-xs text-muted">Income</span>
                        +{(income || 0).toLocaleString()}
                    </div>
                    <div className="text-danger">
                        <span className="block text-xs text-muted">Outcome</span>
                        -{(outcome || 0).toLocaleString()}
                    </div>
                </div>
            </div>

            <div style={{ height: '250px', position: 'relative' }}>
                <Doughnut data={chartData} options={options} />
                {/* Center Text Overlay */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -60%)', // Adjusted slightly up to account for legend
                    textAlign: 'center',
                    pointerEvents: 'none',
                }}>
                    <div className="text-muted text-xs">Total Expense</div>
                    <div className="text-lg font-bold text-main">
                        {(outcome || 0).toLocaleString()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PieChartSection;
