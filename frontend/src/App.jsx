import { useState } from 'react';
import UploadForm from './components/UploadForm';
import ItemList from './components/ItemList';
import CategoryPieChart from './components/CategoryPieChart';
import MonthlyBarChart from './components/MonthlyBarChart';
import './App.css';

const TABS = [
  { key: 'upload', label: 'アップロード' },
  { key: 'items', label: '一覧' },
  { key: 'summary', label: '集計' },
];

function App() {
  const [tab, setTab] = useState('upload');
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="app">
      <header>
        <h1>レシート家計簿</h1>
        <nav>
          {TABS.map((t) => (
            <button
              key={t.key}
              className={tab === t.key ? 'active' : ''}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {tab === 'upload' && <UploadForm onUploaded={() => setRefreshKey((k) => k + 1)} />}
        {tab === 'items' && <ItemList refreshKey={refreshKey} />}
        {tab === 'summary' && (
          <div className="summary-grid">
            <CategoryPieChart refreshKey={refreshKey} />
            <MonthlyBarChart refreshKey={refreshKey} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
