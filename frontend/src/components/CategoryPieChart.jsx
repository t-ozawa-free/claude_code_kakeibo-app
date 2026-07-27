import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { fetchCategorySummary } from '../api';

const COLORS = [
  '#4e79a7',
  '#f28e2b',
  '#e15759',
  '#76b7b2',
  '#59a14f',
  '#edc949',
  '#af7aa1',
  '#ff9da7',
];

export default function CategoryPieChart({ refreshKey }) {
  const [summary, setSummary] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategorySummary()
      .then(setSummary)
      .catch((err) => setError(err.message));
  }, [refreshKey]);

  if (error) return <p className="error">{error}</p>;
  if (summary.length === 0) return <p>集計データがありません。</p>;

  const data = {
    labels: summary.map((s) => s.category),
    datasets: [
      {
        data: summary.map((s) => s.total),
        backgroundColor: summary.map((_, i) => COLORS[i % COLORS.length]),
      },
    ],
  };

  return (
    <div className="card">
      <h2>カテゴリ別支出</h2>
      <div className="chart-wrap">
        <Pie data={data} />
      </div>
    </div>
  );
}
