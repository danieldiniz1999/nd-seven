-- Mantém updated_at atualizado automaticamente nas tabelas que possuem a coluna.
create or replace function public.set_updated_at() returns trigger
  language plpgsql
  set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_updated_at_companies on public.companies;
create trigger set_updated_at_companies
  before update on public.companies
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at_subscriptions on public.subscriptions;
create trigger set_updated_at_subscriptions
  before update on public.subscriptions
  for each row execute function public.set_updated_at();
