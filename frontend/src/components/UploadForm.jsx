import { useState } from 'react';
import { uploadReceipt } from '../api';

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  function handleFileChange(e) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setResult(null);
    setError(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(selected ? URL.createObjectURL(selected) : null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError(null);
    try {
      const data = await uploadReceipt(file);
      setResult(data);
      onUploaded?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>レシートをアップロード</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {previewUrl && (
          <div className="preview">
            <img src={previewUrl} alt="レシートプレビュー" />
          </div>
        )}
        <button type="submit" disabled={!file || loading}>
          {loading ? '解析中...' : 'アップロードして解析'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {result?.warnings?.length > 0 && (
        <ul className="warning-list">
          {result.warnings.map((warning, i) => (
            <li key={i} className="warning">
              ⚠ {warning.message}
            </li>
          ))}
        </ul>
      )}

      {result && (
        <div className="result">
          <h3>解析結果</h3>
          <p>
            店名: {result.receipt.store || '(不明)'} / 日付: {result.receipt.date || '(不明)'}
          </p>
          <ul>
            {result.items.map((item) => (
              <li key={item.id}>
                {item.name} — {item.amount.toLocaleString()}円({item.category})
              </li>
            ))}
          </ul>
          <p>合計: {result.receipt.total.toLocaleString()}円</p>
        </div>
      )}
    </div>
  );
}
