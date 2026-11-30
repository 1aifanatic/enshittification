import { changesCsv } from '#lib/server/tables.ts';

export const prerender = true;

export const GET = () =>
  new Response(changesCsv(), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
