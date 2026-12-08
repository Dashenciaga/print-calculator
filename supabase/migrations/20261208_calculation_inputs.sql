-- ═══════════════════════════════════════════════════════════════════════════
--  Хадгалсан тооцоог дахин нээх: тооцооны бүх оролт, бүтээгдэхүүн, үйлчлүүлэгчийн үнэ.
--  Дахин ажиллуулахад аюулгүй.
-- ═══════════════════════════════════════════════════════════════════════════
alter table public.calculations add column if not exists product text;
alter table public.calculations add column if not exists client  bigint;
alter table public.calculations add column if not exists inputs  jsonb;

-- Хэт том объект хадгалахаас сэргийлнэ (ердийн оролт ~1 KB)
alter table public.calculations drop constraint if exists calculations_inputs_size;
alter table public.calculations add constraint calculations_inputs_size
  check (inputs is null or pg_column_size(inputs) < 16384);

-- Сэрээгч (/api/keepalive) энэ функцээр баазыг өдөр бүр хөдөлгөнө — хэрэглэгчийн өгөгдөл уншихгүй.
create or replace function public.keepalive() returns timestamptz
  language sql stable security invoker set search_path = '' as $$ select now() $$;
revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon, authenticated;
