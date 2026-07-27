import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import Anthropic from '@anthropic-ai/sdk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '..', '.env') });

const client = new Anthropic();

export const CATEGORIES = ['食費', '日用品', '外食', '交通', '娯楽', '医療', '衣類', 'その他'];

const RECEIPT_SCHEMA = {
  type: 'object',
  properties: {
    store: { type: 'string', description: '店名。読み取れない場合は空文字列にする。' },
    date: { type: 'string', description: '購入日(YYYY-MM-DD形式)。読み取れない場合は空文字列にする。' },
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: '商品名' },
          amount: { type: 'integer', description: '金額(円、整数)' },
          category: { type: 'string', enum: CATEGORIES, description: '品目のカテゴリ' },
        },
        required: ['name', 'amount', 'category'],
        additionalProperties: false,
      },
    },
    total: { type: 'integer', description: '合計金額(円)。読み取れない場合は0。' },
  },
  required: ['store', 'date', 'items', 'total'],
  additionalProperties: false,
};

export async function extractReceipt(imageBuffer, mimeType) {
  const base64Data = imageBuffer.toString('base64');

  const response = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: { type: 'base64', media_type: mimeType, data: base64Data },
          },
          {
            type: 'text',
            text:
              'このレシート画像を読み取り、店名・購入日・品目(商品名・金額・カテゴリ)・合計金額を抽出してください。' +
              `品目ごとのカテゴリは次のいずれかから選んでください: ${CATEGORIES.join('、')}。` +
              '金額は実際に支払った金額(円)を整数で入力してください。',
          },
        ],
      },
    ],
    output_config: {
      format: { type: 'json_schema', schema: RECEIPT_SCHEMA },
    },
  });

  const textBlock = response.content.find((block) => block.type === 'text');
  if (!textBlock) {
    throw new Error('Claude APIからテキスト応答を取得できませんでした。');
  }

  return JSON.parse(textBlock.text);
}
