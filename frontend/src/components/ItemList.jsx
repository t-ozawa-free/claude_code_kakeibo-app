import { useEffect, useState } from 'react';
import { fetchItems } from '../api';

export default function ItemList({ refreshKey }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .catch((err) => setError(err.message));
  }, [refreshKey]);

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="card">
      <h2>品目一覧</h2>
      {items.length === 0 ? (
        <p>まだ登録されたレシートがありません。</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>日付</th>
              <th>店名</th>
              <th>商品名</th>
              <th>カテゴリ</th>
              <th>金額</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.store}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.amount.toLocaleString()}円</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
