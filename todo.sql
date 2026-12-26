create table if not exists public.solicitudes(
 id bigint generated always as identity primary key,
 numero text unique not null check(length(numero)<20),
 user_id uuid references auth.users on delete set null,
 plan text not null check(length(plan)<60),
 categoria text not null check(length(categoria)<60),
 respuestas jsonb not null check(pg_column_size(respuestas)<20000),
 extras jsonb not null default '[]' check(pg_column_size(extras)<3000),
 estado text not null default 'Solicitud recibida' check(estado in('Solicitud recibida','Cotización enviada','Aprobada','Rechazada','Pendiente de inicio','Diseño','Desarrollo','Revisión','Finalizada','Entregada')),
 precio numeric, comentario text not null default '',
 creado timestamptz not null default now());
alter table public.solicitudes enable row level security;
drop policy if exists enviar on public.solicitudes;
create policy enviar on public.solicitudes for insert to anon,authenticated
 with check((user_id is null or user_id=auth.uid()) and estado='Solicitud recibida' and precio is null and comentario='');
drop policy if exists ver_propias on public.solicitudes;
create policy ver_propias on public.solicitudes for select to authenticated using(user_id=auth.uid());
revoke all on public.solicitudes from anon,authenticated;
grant insert on public.solicitudes to anon,authenticated;
grant select on public.solicitudes to authenticated;

create table if not exists public.ajustes(id int primary key check(id=1), datos jsonb not null);
alter table public.ajustes enable row level security;
drop policy if exists leer on public.ajustes;
create policy leer on public.ajustes for select using(true);
revoke all on public.ajustes from anon,authenticated;
grant select on public.ajustes to anon,authenticated;
insert into public.ajustes values(1,'{}') on conflict do nothing;

create table if not exists public.admins(user_id uuid primary key references auth.users on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon,authenticated;
grant select on public.admins to service_role;
create or replace function public.es_admin() returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from public.admins where user_id=auth.uid())$$;

create table if not exists public.perfiles(id uuid primary key references auth.users on delete cascade, nombre text, whatsapp text, foto text);
alter table public.perfiles enable row level security;
drop policy if exists propio on public.perfiles;
create policy propio on public.perfiles for all to authenticated using(id=auth.uid() or public.es_admin()) with check(id=auth.uid());
grant select,insert,update on public.perfiles to authenticated;
create or replace function public.nuevo_perfil() returns trigger language plpgsql security definer set search_path='' as $$begin insert into public.perfiles(id,nombre) values(new.id,new.email); return new; end$$;
create or replace trigger al_registrar after insert on auth.users for each row execute function public.nuevo_perfil();
insert into public.perfiles(id,nombre) select id,email from auth.users on conflict do nothing;

create table if not exists public.mensajes(id bigint generated always as identity primary key, cliente uuid not null references auth.users on delete cascade, autor uuid not null default auth.uid() references auth.users on delete cascade, texto text not null check(length(texto) between 1 and 1000), creado timestamptz not null default now());
alter table public.mensajes enable row level security;
drop policy if exists ver on public.mensajes;
create policy ver on public.mensajes for select to authenticated using(cliente=auth.uid() or public.es_admin());
drop policy if exists escribir on public.mensajes;
create policy escribir on public.mensajes for insert to authenticated with check(autor=auth.uid() and (cliente=auth.uid() or public.es_admin()));
revoke all on public.mensajes from anon,authenticated;
grant select on public.mensajes to authenticated;
grant insert(cliente,texto) on public.mensajes to authenticated;
do $$begin alter publication supabase_realtime add table public.mensajes, public.solicitudes; exception when duplicate_object then null; end$$;

drop policy if exists admin_ver on public.solicitudes;
create policy admin_ver on public.solicitudes for select to authenticated using(public.es_admin());
drop policy if exists admin_editar on public.solicitudes;
create policy admin_editar on public.solicitudes for update to authenticated using(public.es_admin()) with check(public.es_admin());
grant update(estado,precio,comentario) on public.solicitudes to authenticated;
drop policy if exists admin_ajustes on public.ajustes;
create policy admin_ajustes on public.ajustes for update to authenticated using(public.es_admin()) with check(public.es_admin());
grant update on public.ajustes to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('avatars','avatars',true,2097152,array['image/png','image/jpeg','image/webp']) on conflict do nothing;
drop policy if exists foto_propia on storage.objects;
create policy foto_propia on storage.objects for all to authenticated using(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text) with check(bucket_id='avatars' and (storage.foldername(name))[1]=auth.uid()::text);


alter table public.mensajes add column if not exists archivo text check(archivo like cliente::text||'/%');
grant insert(archivo) on public.mensajes to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values
('adjuntos','adjuntos',false,5242880,array['image/png','image/jpeg','image/webp','application/pdf','application/zip','application/x-zip-compressed']),
('portafolio','portafolio',true,3145728,array['image/png','image/jpeg','image/webp']) on conflict do nothing;
drop policy if exists adj_ver on storage.objects;
create policy adj_ver on storage.objects for select to authenticated using(bucket_id='adjuntos' and ((storage.foldername(name))[1]=auth.uid()::text or public.es_admin()));
drop policy if exists adj_subir on storage.objects;
create policy adj_subir on storage.objects for insert to authenticated with check(bucket_id='adjuntos' and ((storage.foldername(name))[1]=auth.uid()::text or public.es_admin()));
drop policy if exists porta_admin on storage.objects;
create policy porta_admin on storage.objects for insert to authenticated with check(bucket_id='portafolio' and public.es_admin());


-- Suspender, reactivar y eliminar cuentas (solo administrador)
create or replace function public.admin_cuenta(objetivo uuid, accion text) returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.es_admin() or objetivo=auth.uid() then raise exception 'No permitido'; end if;
 if accion='eliminar' then delete from auth.users where id=objetivo;
 elsif accion='suspender' then update auth.users set banned_until=now()+interval '100 years' where id=objetivo; delete from auth.sessions where user_id=objetivo;
 elsif accion='reactivar' then update auth.users set banned_until=null where id=objetivo;
 end if;
end$$;
revoke execute on function public.admin_cuenta(uuid,text) from public,anon;
grant execute on function public.admin_cuenta(uuid,text) to authenticated;

update public.ajustes set datos=datos||'{"whatsapp":"50492927987","tiktok":"https://www.tiktok.com/@codeck_hn"}' where id=1;

-- Administrador: si aún no has creado y confirmado la cuenta, vuelve a ejecutar esta línea después
insert into public.admins select id from auth.users where email='zamorag654@gmail.com' and email_confirmed_at is not null on conflict do nothing;
