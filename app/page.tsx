
'use client';

import Link from 'next/link';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function Page() {
  const { data: records, error } = useSWR('/api/records', fetcher);

  if (error) return <div>エラー</div>;
  if (!records) return <div>読み込み中...</div>;

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <h1>家計簿一覧</h1>

      <ul>
        {records.map((r: any) => (
          <li key={r.id}>
            <Link href={`/detail/${r.id}`}>
              {r.date} / {r.title} / {r.amount}円
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
