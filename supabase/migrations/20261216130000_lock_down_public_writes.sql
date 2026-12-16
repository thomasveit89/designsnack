-- These policies applied to every role (including anon) with an always-true condition,
-- so anyone with the public key could insert or update content.
-- The service role bypasses RLS, so admin writes keep working without them.
drop policy if exists "Allow insert for service role" on principles;
drop policy if exists "Allow update for service role" on principles;
drop policy if exists "Allow insert for service role" on questions;
drop policy if exists "Allow update for service role" on questions;

-- Pin search_path (Supabase lint 0011). Bodies reference public tables unqualified.
alter function public.update_updated_at_column() set search_path = public;
alter function public.get_random_questions(uuid[], integer, integer) set search_path = public;
alter function public.get_question_statistics() set search_path = public;
