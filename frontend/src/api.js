const BASE_URL = '/api';

export async function uploadReceipt(file) {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${BASE_URL}/receipts`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'アップロードに失敗しました。');
  }

  return res.json();
}

export async function fetchItems() {
  const res = await fetch(`${BASE_URL}/items`);
  if (!res.ok) throw new Error('一覧の取得に失敗しました。');
  return res.json();
}

export async function fetchCategorySummary() {
  const res = await fetch(`${BASE_URL}/summary/category`);
  if (!res.ok) throw new Error('カテゴリ集計の取得に失敗しました。');
  return res.json();
}

export async function fetchMonthlySummary() {
  const res = await fetch(`${BASE_URL}/summary/monthly`);
  if (!res.ok) throw new Error('月別集計の取得に失敗しました。');
  return res.json();
}
