-- Login por nome de usuario: cada perfil pode ter um username unico.
-- O login aceita usuario ou e-mail; o usuario e resolvido para o e-mail da conta no servidor.
alter table public.profiles add column if not exists username text unique;
