const sb=window.supabase?.createClient(CONFIG.url,CONFIG.key);
const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let ajustes={whatsapp:CONFIG.whatsapp,planes:[
{nombre:'Normal',etiqueta:'Precio más económico',precio:'',desc:'Para emprendedores que comienzan.',incluye:['WhatsApp','Ubicación','Galería','Horarios']},
{nombre:'Profesional',etiqueta:'Más cotizado',precio:'',desc:'La mejor relación entre precio y funciones.',incluye:['WhatsApp','Ubicación','Galería','Horarios','Catálogo','Reservaciones','Promociones','Opiniones']},
{nombre:'Empresarial',etiqueta:'Solución avanzada',precio:'',desc:'Funciones avanzadas e integraciones.',incluye:['WhatsApp','Ubicación','Galería','Horarios','Catálogo','Reservaciones','Promociones','Opiniones','Panel administrativo','Pagos en línea','Inventario']}]};
const EXTRAS=ajustes.planes[2].incluye.concat('Chat en vivo','Varios idiomas');
function pintaPlanes(){$('#listaPlanes').innerHTML=ajustes.planes.map((p,i)=>p.oculto?'':`<article class="${i==1?'top':''}">${i==1?'<mark>MÁS ELEGIDO</mark>':''}<h3>${esc(p.nombre)}</h3><small>${esc(p.etiqueta)}</small><p>${esc(p.desc)}</p><h3>${esc(p.precio||'Precio por cotizar')}</h3>${p.descuento?`<p>${esc(p.descuento)}</p>`:''}<ul>${p.incluye.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="btn" data-plan="${i}">Elegir ${esc(p.nombre)}</button></article>`).join('')}

// Formato: texto[opciones] ; * = respuesta escrita ; > = solo si la anterior principal fue "Sí"
const BASE='¿Cuál es el nombre de tu negocio?*|¿A qué se dedica?*|¿Ya tienes logotipo?[Sí, tengo uno,No tengo,Necesito ayuda con la identidad]|¿Tienes colores o identidad visual?|¿Tienes fotografías?[Ya tengo,Necesito fotografías,Quiero subir las mías]|¿Tienes página web actualmente?|>¿Cuál es su dirección?*|¿En qué ciudad está tu negocio?*|¿Cuál es tu WhatsApp?*|¿Cuál es tu correo?*|¿Qué redes sociales usas?*';
const COMUN='¿Quieres mostrar precios?|¿Quieres mostrar horarios?|¿Quieres mostrar la ubicación?|¿Necesitas galería de fotos?|¿Quieres incluir promociones?|¿Quieres recibir mensajes por WhatsApp?|¿Quieres mostrar opiniones de clientes?|¿Necesitas panel administrativo?';
const CAT={
'Restaurante':'¿Tienes menú digital?|¿Quieres mostrar tus platillos?|¿Necesitas pedidos en línea?|>¿Qué métodos de pago usarás?*|¿Necesitas reservaciones?|¿Tienes servicio a domicilio?|>¿Qué zonas de entrega cubres?*|¿Quieres modificar precios desde la página?',
'Car Wash':'¿Qué servicios ofreces?*|¿Tienes paquetes de lavado?|>Describe los paquetes*|¿Necesitas reservaciones?|>¿Quieres gestionar horarios?|¿Ofreces servicio a domicilio?|¿Tienes varias sucursales?|¿Necesitas historial de clientes?',
'Venta de tecnología':'¿Qué productos vendes?[Computadoras,Teléfonos,Accesorios,Varios]|¿Necesitas catálogo?|>¿Cuántos productos?*|¿Necesitas carrito?|>¿Pagos en línea?|¿Mostrarás disponibilidad?|¿Administrarás inventario?|¿Mostrarás garantías?',
'Tienda de ropa':'¿Para quién es la ropa?[Damas,Caballeros,Niños,Todos]|¿Manejas tallas?|>¿Cuáles tallas?*|¿Manejas colores por prenda?|¿Necesitas catálogo?|¿Necesitas carrito?|>¿Ofreces envíos?|¿Usarás cupones?',
'Supermercado':'¿Qué departamentos tienes?*|¿Pedidos en línea?|>¿Entrega a domicilio?|>¿Recoger en tienda?|¿Administrarás inventario?|¿Tienes varias sucursales?|¿Ofertas semanales?|¿Programa de clientes frecuentes?',
'Pulpería':'¿Qué productos vendes más?*|¿Quieres lista de productos?|¿Recibes pedidos?|>¿Entregas a domicilio?|>¿Qué colonias cubres?*|¿Vendes recargas?|¿Aceptas transferencias?|¿Avisarás productos nuevos?',
'Barbería':'¿Qué servicios ofreces?*|¿Cuántos barberos son?*|¿Quieres citas en línea?|>¿El cliente elige barbero?|>¿Recordatorios por WhatsApp?|¿Vendes productos?|¿Ofreces servicio a domicilio?|¿Mostrarás cortes realizados?',
'Heladería':'¿Qué sabores o productos ofreces?*|¿Menú digital?|¿Pedidos en línea?|>¿Entrega a domicilio?|¿Vendes para eventos?|>¿Formulario de reserva de eventos?|¿Sabores de temporada?|¿Tienes varias sucursales?',
'Clínica':'¿Qué especialidades atiendes?*|¿Mostrarás a los doctores?|>¿Cuántos doctores?*|¿Citas en línea?|>¿El paciente elige doctor?|¿Atiendes emergencias?|¿Trabajas con seguros?|¿Publicarás consejos de salud?',
'Gimnasio':'¿Qué disciplinas ofreces?*|¿Tienes membresías?|>Describe los planes*|>¿Pago en línea?|¿Horarios de clases?|¿Mostrarás entrenadores?|¿Reserva de clases?|¿Ofreces día de prueba?',
'Hotel':'¿Cuántas habitaciones tienes?*|¿Qué tipos de habitación?*|¿Reservaciones en línea?|>¿Mostrar disponibilidad?|>¿Cobrar anticipo?|¿Tienes restaurante?|¿Mostrarás amenidades?|¿Necesitas versión en inglés?',
'Agencia de viajes':'¿Qué destinos ofreces?*|¿Vendes paquetes?|>¿Incluyen itinerario?|¿Solicitudes de cotización?|¿Reservas en línea?|>¿Pagos en línea?|¿Ofreces viajes grupales?|¿Asesoras sobre documentos?',
'Inmobiliaria':'¿Qué propiedades manejas?[Casas,Terrenos,Apartamentos,Varios]|¿Venta o alquiler?[Venta,Alquiler,Ambos]|¿Cuántas propiedades?*|¿Buscador con filtros?|¿Mapa por propiedad?|¿Solicitar visitas?|¿Tienes varios agentes?|>¿Contacto por agente?',
'Empresa':'¿Cuál es tu rubro?*|¿Página de quiénes somos?|¿Mostrarás servicios?|¿Portafolio de clientes?|¿Solicitudes de cotización?|¿Bolsa de empleo?|¿Correos corporativos?|¿Portal para clientes?',
'Tienda en línea':'¿Qué vendes?*|¿Cuántos productos?*|¿Necesitas carrito?|>¿Pago en línea?|¿Envíos nacionales?|>¿Calcular costo de envío?|¿Control de inventario?|¿Cupones de descuento?',
'Otro tipo de negocio':'Describe tu negocio*|¿Qué quieres lograr con la página?*|¿Vendes productos?|>¿Necesitas catálogo?|¿Ofreces servicios?|>¿Necesitas citas?|¿Registro de clientes?|¿Alguna integración especial?'};

const parse=s=>s.split('|').map(t=>{const dep=t[0]=='>';if(dep)t=t.slice(1);const m=t.match(/^(.*?)\[(.*)\]$/);let q=m?m[1]:t,o=m?m[2].replace('Sí, tengo','Sí tengo').split(','):['Sí','No'];if(q.endsWith('*')){q=q.slice(0,-1);o=null}return{q,o,dep}});
let est={plan:1,i:0,r:{},extras:[]};
const NEGOCIO={'Restaurante':'tu restaurante','Car Wash':'tu car wash','Venta de tecnología':'tu tienda de tecnología','Tienda de ropa':'tu tienda de ropa','Barbería':'tu barbería','Clínica':'tu clínica','Gimnasio':'tu gimnasio','Hotel':'tu hotel'};
const titulo=q=>{const n=NEGOCIO[est.r.cat];return !n?q:q=='¿Cuál es el nombre de tu negocio?'?`¿Cómo se llama ${n}?`:q.replace('tu negocio',n)};
function preguntas(){if(est.r.plan)est.plan=Math.max(0,ajustes.planes.findIndex(p=>p.nombre==est.r.plan));let padre;const f=l=>l.filter(p=>{if(p.dep)return est.r[padre]=='Sí';padre=p.q;return true});
const c=est.r.cat;return[...f(parse(BASE)),...(est.fijo?[]:[{q:'¿Qué tipo de página web necesitas?',k:'cat',o:Object.keys(CAT)}]),...(c?f(parse(CAT[c]+'|'+COMUN)):[]),...(est.fijo?[{q:'¿Qué plan te interesa?',k:'plan',o:ajustes.planes.map(p=>p.nombre)}]:[]),{q:'Funciones adicionales',k:'extras'},{q:'Observaciones (opcional)',k:'obs',o:null},{q:'resumen',k:'fin'}]}
function abrir(plan){est.plan=+plan;$('#config').showModal();pinta()}
function pinta(){const L=preguntas(),p=L[est.i],k=p.k||p.q,v=est.r[k]||'',plan=ajustes.planes[est.plan];$('#barra').value=est.i/(L.length-1);
let h=`<small>Plan ${esc(plan.nombre)}, paso ${est.i+1} de ${L.length}</small>`;
if(k=='fin')h+=`<h2>¡Tu proyecto está tomando forma!</h2><p>Revisa tus respuestas y envía tu solicitud.</p><pre>${esc(mensaje())}</pre><button class="btn" id="enviar">Solicitar mi página web</button> <button class="linea" data-wa="1">Solicitar por WhatsApp</button><p id="aviso" role="status"></p>`;
else{h+=`<h2>${esc(titulo(p.q))}</h2>`;
if(k=='extras')h+=EXTRAS.map(x=>`<button class="op ${est.extras.includes(x)?'sel':''}" data-extra="${x}">${x} <small>${plan.incluye.includes(x)?'Incluido':'Puede tener costo adicional'}</small></button>`).join('');
else if(p.o)h+=p.o.map(o=>`<button class="op ${v==o?'sel':''}" data-op="${esc(o)}">${esc(o)}</button>`).join('');
else h+=`<textarea id="txt" maxlength="500" aria-label="${esc(p.q)}">${esc(v)}</textarea><p id="aviso" role="alert"></p>`}
h+=`<p>${est.i?'<button class="linea" id="atras">Regresar</button> ':''}${k!='fin'?'<button class="btn" id="sigue">Continuar</button>':''}</p>`;$('#paso').innerHTML=h;$('#paso').dataset.k=k}
function avanza(){const k=$('#paso').dataset.k,t=$('#txt'),a=m=>{const e=$('#aviso');if(e)e.textContent=m;else alert(m)};
if(t){const v=t.value.trim();if(!v&&k!='obs')return a('Escribe una respuesta para continuar.');if(k.includes('correo')&&!/^\S+@\S+\.\S+$/.test(v))return a('Revisa el correo.');if(k.includes('WhatsApp?')&&v.replace(/\D/g,'').length<8)return a('El número necesita al menos 8 dígitos.');est.r[k]=v}
else if(k!='extras'&&!est.r[k])return a('Elige una opción para continuar.');est.i++;pinta()}
function visibles(){return preguntas().filter(p=>p.k!='fin'&&p.k!='extras').map(p=>[p.q,est.r[p.k||p.q]||'-'])}
function mensaje(){return `Hola, CODECK HN. Quiero solicitar una página web.\n\nPLAN SELECCIONADO:\n${ajustes.planes[est.plan].nombre}\n\nRESPUESTAS:\n${visibles().map(([q,r])=>q+' '+r).join('\n')}\n\nFUNCIONES ADICIONALES:\n${est.extras.join(', ')||'Ninguna'}`}
function whatsapp(txt){const n=ajustes.whatsapp.replace(/\D/g,'');if(!n)return alert('El número de WhatsApp aún no está configurado.');window.open(`https://wa.me/${n}?text=${encodeURIComponent(txt)}`,'_blank','noopener')}
async function enviar(b){b.disabled=true;const numero='CK-'+crypto.randomUUID().slice(0,8).toUpperCase(),u=(await sb?.auth.getSession())?.data.session?.user;
const res=sb&&await sb.from('solicitudes').insert({numero,user_id:u?.id??null,plan:ajustes.planes[est.plan].nombre,categoria:est.r.cat,respuestas:Object.fromEntries(visibles()),extras:est.extras});
if(!res||res.error){b.disabled=false;$('#aviso').textContent='No se pudo enviar. Intenta de nuevo o usa WhatsApp.'}else $('#aviso').textContent='Solicitud recibida. Tu número es '+numero}

async function cuenta(){if(!sb)return alert('Sin conexión con el servidor.');const u=(await sb.auth.getSession()).data.session?.user,P=$('#panel');
if(u){const{data,error}=await sb.from('solicitudes').select('numero,plan,estado,precio,comentario').eq('user_id',u.id);
P.innerHTML=`<h2>Mis solicitudes</h2><p>${esc(u.email)}</p>${error?'No se pudieron cargar.':data.map(s=>`<pre>${esc(s.numero)} (${esc(s.plan)})\nEstado: ${esc(s.estado)}\nCotización: ${esc(s.precio??'pendiente')}\n${esc(s.comentario)}</pre>`).join('')||'Aún no tienes solicitudes.'}<button class="btn" data-x="perfil">Mi perfil</button> <button class="btn" data-x="chat">Chat con CODECK</button> <button class="linea" id="salir">Cerrar sesión</button>`}
else P.innerHTML='<h2>Tu cuenta</h2><input id="mail" type="email" placeholder="Correo"><input id="clave" type="password" placeholder="Contraseña (mínimo 8)"><button class="btn" data-auth="entrar">Iniciar sesión</button> <button class="linea" data-auth="crear">Crear cuenta</button> <button class="linea" data-auth="olvido">Recuperar contraseña</button><p id="msg" role="status"></p>';
if(!$('#cuenta').open)$('#cuenta').showModal()}
async function auth(a){const email=$('#mail').value,password=$('#clave').value,url=location.href.split('#')[0],m=$('#msg');
if(a=='crear'&&password.length<8)return m.textContent='Usa al menos 8 caracteres.';
const{error}=a=='entrar'?await sb.auth.signInWithPassword({email,password}):a=='crear'?await sb.auth.signUp({email,password,options:{emailRedirectTo:url}}):await sb.auth.resetPasswordForEmail(email,{redirectTo:url});
if(error)m.textContent='No se pudo completar: '+error.message;else if(a=='entrar')cuenta();else m.textContent='Revisa tu correo para continuar.'}
sb?.auth.onAuthStateChange(e=>{if(e=='PASSWORD_RECOVERY')setTimeout(async()=>{const password=prompt('Escribe tu nueva contraseña');if(password){const{error}=await sb.auth.updateUser({password});alert(error?error.message:'Contraseña actualizada.')}})});

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,k=$('#paso').dataset.k;
if(d.plan){est.i=0;est.fijo=false;delete est.r.plan;abrir(d.plan)}else if(b.className=='cerrar')b.closest('dialog').close();
else if(d.op){if(k=='cat'&&est.r.cat!=d.op)est.r={...Object.fromEntries(parse(BASE).map(p=>[p.q,est.r[p.q]])),cat:d.op};else est.r[k]=d.op;pinta()}
else if(d.extra){const x=d.extra;est.extras=est.extras.includes(x)?est.extras.filter(y=>y!=x):[...est.extras,x];pinta()}
else if(b.id=='sigue')avanza();else if(b.id=='atras'){const t=$('#txt');if(t)est.r[k]=t.value;est.i--;pinta()}
else if(b.id=='enviar')enviar(b);else if('wa'in d)whatsapp(d.wa?mensaje():'Hola, CODECK HN. Quiero información.');
else if(b.id=='btnCuenta')cuenta();else if(d.auth)auth(d.auth);else if(b.id=='salir')sb.auth.signOut().then(cuenta)});
pintaPlanes();
sb?.from('ajustes').select('datos').eq('id',1).maybeSingle().then(({data})=>{if(data){ajustes={...ajustes,...Object.fromEntries(Object.entries(data.datos).filter(x=>x[1]))};pintaPlanes()}});
