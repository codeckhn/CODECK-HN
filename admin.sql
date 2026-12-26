-- Crea tu cuenta de administrador. Ejecutar DESPUÉS de todo.sql.
-- Escribe tu contraseña entre las comillas de "clave" antes de presionar Run.
do $$
declare
 correo text := 'zamorag654@gmail.com';
 clave  text := 'ESCRIBE_AQUI';
 uid uuid;
begin
 if clave = 'ESCRIBE_AQUI' or length(clave) < 8 then raise exception 'Escribe tu contraseña (mínimo 8 caracteres)'; end if;
 select id into uid from auth.users where email = correo;
 if uid is null then
  uid := gen_random_uuid();
  insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change_token_new,email_change)
  values('00000000-0000-0000-0000-000000000000',uid,'authenticated','authenticated',correo,extensions.crypt(clave,extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','');
  insert into auth.identities(id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
  values(gen_random_uuid(),uid,uid::text,jsonb_build_object('sub',uid::text,'email',correo,'email_verified',true),'email',now(),now(),now());
 else
  update auth.users set encrypted_password=extensions.crypt(clave,extensions.gen_salt('bf')), email_confirmed_at=coalesce(email_confirmed_at,now()) where id=uid;
 end if;
 insert into public.admins values(uid) on conflict do nothing;
end $$;
