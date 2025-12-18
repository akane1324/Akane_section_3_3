'use client';

import { useParams } from 'next/navigation';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function DetailPage() {
  const params = useParams();
  const { data: records } = useSWR('/api/records', fetcher);

  if (!records) return <div>読み込み中...</div>;

  const record = records.find((r: any) => r.id === Number(params.id));

  if (!record) return <div>データが見つかりません</div>;

  return (
    <div>
      <h1>詳細</h1>
      <p>{record.date}</p>
      <p>{record.title}</p>
      <p>{record.amount}円</p>
    </div>
  );
}


