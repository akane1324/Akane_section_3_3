import { records } from '@/mockData';

export async function GET() {
  return Response.json(records);
}
