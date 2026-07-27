import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { fetchMonthlySummary } from '../api';

export default function MonthlyBarChart({ refreshKey }) {
  const [summary, setSummary] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMonthlySummary()
      .then(setSummary)
      .catch((err) => setError(err.message));
  }, [refreshKey]);

  if (error) return <p className="error">{error}</p>;
  if (summary.length === 0) return <p>集計データがありません。</p>;

  const data = {
    labels: summary.map((s) => s.month),
    datasets: [
      {
        label: '月別支出合計(円)',
        data: summary.map((s) => s.total),
        backgroundColor: '#4e79a7',
      },
    ],
  };

  const options = {
    responsive: true,
    scales: { y: { beginAtZero: true } },
  };

  return (
    <div className="card">
      <h2>月別支出</h2>
      <div className="chart-wrap">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
