export function buildReceiptWarnings(extracted, existingReceipts) {
  const warnings = [];

  if (extracted.total < 0) {
    warnings.push({
      type: 'negative_amount',
      message: `合計金額が負の値です(${extracted.total}円)。`,
    });
  }

  for (const item of extracted.items) {
    if (item.amount < 0) {
      warnings.push({
        type: 'negative_amount',
        message: `品目「${item.name}」の金額が負の値です(${item.amount}円)。`,
      });
    }
  }

  const isDuplicate = existingReceipts.some(
    (r) => r.store === extracted.store && r.date === extracted.date && r.total === extracted.total,
  );
  if (isDuplicate) {
    warnings.push({
      type: 'duplicate_receipt',
      message: `同じ店名(${extracted.store || '不明'})・日付(${extracted.date || '不明'})・合計金額(${extracted.total.toLocaleString()}円)のレシートが既に登録されています。`,
    });
  }

  return warnings;
}
