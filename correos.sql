-- OPCIONAL: avisos por correo. Requiere cuenta en resend.com con dominio verificado.
-- Cambia los dos valores de abajo y ejecuta después de todo.sql
create extension if not exists pg_net;
create schema if not exists privado;
create table if not exists privado.correo(id int primary key default 1, clave text, remitente text);
insert into privado.correo values(1,'TU_CLAVE_RESEND','avisos@TU_DOMINIO') on conflict(id) do update set clave=excluded.clave, remitente=excluded.remitente;

create or replace function privado.enviar(para text, asunto text, texto text) returns void language sql security definer set search_path='' as $$
 select net.http_post(url:='https://api.resend.com/emails', headers:=jsonb_build_object('Authorization','Bearer '||clave,'Content-Type','application/json'), body:=jsonb_build_object('from',remitente,'to',para,'subject',asunto,'text',texto)) from privado.correo where para is not null;
$$;
create or replace function public.avisar() returns trigger language plpgsql security definer set search_path='' as $$
declare admin text:='zamorag654@gmail.com';
begin
 if tg_table_name='mensajes' then
  perform privado.enviar(case when new.autor=new.cliente then admin else (select email from auth.users where id=new.cliente) end,'Nuevo mensaje en CODECK HN','Entra a la web para leerlo.');
 elsif tg_op='INSERT' then perform privado.enviar(admin,'Nueva solicitud '||new.numero,new.plan||', '||new.categoria);
 else perform privado.enviar((select email from auth.users where id=new.user_id),'Actualización de '||new.numero,'Estado: '||new.estado||'. Revisa Mi cuenta.');
 end if;
 return new;
end$$;
create or replace trigger aviso_solicitud after insert or update on public.solicitudes for each row execute function public.avisar();
create or replace trigger aviso_mensaje after insert on public.mensajes for each row execute function public.avisar();
