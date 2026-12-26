const FAQ=`#Planes y precios
¿Qué hace CODECK HN?|Diseñamos páginas web, tiendas digitales, sistemas empresariales y soluciones tecnológicas.
¿Qué planes hay?|Normal, Profesional y Empresarial.
¿Cuál es el plan más elegido?|El Profesional.
¿Para quién es el plan Normal?|Para emprendedores y pequeños negocios.
¿Para quién es el plan Empresarial?|Para negocios que necesitan funciones avanzadas e integraciones.
¿Cuánto cuesta una página?|Depende del plan y las funciones. Solicita tu cotización.
¿Cómo pido una cotización?|Elige un plan y completa el configurador.
¿Necesito cuenta para cotizar?|No es obligatoria.
¿Para qué sirve la cuenta?|Para ver tus solicitudes, tu perfil y usar el chat.
¿Cuánto tarda mi proyecto?|El plazo se confirma en la cotización.
¿Cómo se paga?|Las formas de pago se acuerdan en la cotización.
¿Puedo pedir funciones adicionales?|Sí; pueden tener un costo extra.
¿Puedo cambiar de plan?|Consúltalo con nosotros antes de aprobar la cotización.
#Funciones
¿Hacen tiendas en línea?|Sí.
¿Pueden incluir carrito de compras?|Sí, según el plan y la cotización.
¿Pueden integrar pagos en línea?|Se evalúa según el proveedor de pagos de tu negocio.
¿Hacen sistemas de inventario?|Sí, como función avanzada.
¿Hacen sistemas de reservaciones?|Sí.
¿Puedo recibir citas?|Sí, indícalo en el configurador.
¿Puedo recibir pedidos por WhatsApp?|Sí.
¿La página se verá en celular?|Sí, el diseño se adapta a celulares, tabletas y computadoras.
#Tipos de negocio
¿Trabajan con restaurantes?|Sí, con menú, pedidos o reservaciones.
¿Trabajan con barberías?|Sí, con servicios y citas.
¿Trabajan con car wash?|Sí, con paquetes y reservaciones.
¿Trabajan con clínicas?|Sí, con especialidades y citas.
¿Trabajan con hoteles?|Sí, con habitaciones y reservaciones.
¿Trabajan con gimnasios?|Sí, con membresías y horarios.
¿Trabajan con inmobiliarias?|Sí, con catálogo de propiedades.
¿Trabajan con pulperías?|Sí.
¿Y si mi negocio no está en la lista?|Elige "Otro tipo de negocio".
#Tu proyecto
¿Necesito logotipo?|No. Indícanos si necesitas ayuda con tu identidad.
¿Necesito fotografías?|Ayudan mucho; indica si las tienes o las necesitas.
¿Puedo usar mis colores?|Sí.
¿Pueden renovar mi página actual?|Sí, cuéntanos su dirección en el configurador.
¿Incluye dominio?|Se especifica en tu cotización.
¿Incluye hosting?|Se especifica en tu cotización.
¿Incluye correos corporativos?|Pídelo como requerimiento y lo cotizamos.
¿Puedo administrar mis productos?|Sí, si tu proyecto incluye panel administrativo.
¿Puedo cambiar mis precios?|Sí, con panel administrativo.
¿Pueden mostrar mi ubicación?|Sí.
¿Puedo enlazar mis redes?|Sí.
¿Hacen páginas en inglés?|Puedes pedir varios idiomas como función adicional.
¿Dan mantenimiento?|Consulta las condiciones en tu cotización.
¿Puedo pedir cambios?|Hay una etapa de revisión antes de finalizar.
#Cuenta y contacto
¿Cómo veo el avance?|Inicia sesión y entra a Mi cuenta.
¿Qué estados tiene un proyecto?|Desde solicitud recibida hasta entregada.
¿Cómo hablo con un asesor?|Por WhatsApp o por el chat de tu cuenta.
Olvidé mi contraseña|Usa "Recuperar contraseña" en Mi cuenta.
No me llegó el correo de confirmación|Revisa tu carpeta de spam.
¿Mi chat es privado?|Solo tú y el administrador tienen acceso a tu conversación.`;
let canal,faq=FAQ;
const dlg=document.body.appendChild(document.createElement('dialog'));
function abre(h){dlg.innerHTML='<button class="cerrar" aria-label="Cerrar">✕</button>'+h;if(!dlg.open)dlg.showModal()}
dlg.addEventListener('close',()=>{if(canal){sb.removeChannel(canal);canal=null}});
function bot(){abre('<h2><img class="mini" src="assets/bot.png" alt="" onerror="this.remove()"> Preguntas frecuentes</h2><input id="busca" placeholder="Busca tu pregunta" aria-label="Buscar"><div id="lista"></div><p><a class="btn" href="#planes" id="ver">Ver planes y precios</a> <button class="linea" data-plan="1">Cotizar</button> <button class="linea" data-wa=""><i class="fa-brands fa-whatsapp"></i> WhatsApp</button></p>');
const limpia=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f¿?]/g,'');
const pinta=t=>$('#lista').innerHTML=faq.split('\n').filter(l=>l.trim()&&(!t||(l[0]!='#'&&limpia(t).split(' ').every(w=>limpia(l).includes(w))))).map(l=>{if(l[0]=='#')return`<h3>${esc(l.slice(1))}</h3>`;const[q,r]=l.split('|');return`<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`}).join('')||'Sin resultados. Escríbenos por WhatsApp.';
pinta('');$('#busca').oninput=e=>pinta(e.target.value);$('#ver').onclick=()=>dlg.close();dlg.querySelector('[data-plan]').addEventListener('click',()=>dlg.close())}
document.querySelectorAll('.tk').forEach(a=>a.onclick=e=>{if(!/^https:/.test(a.getAttribute('href'))){e.preventDefault();alert('El enlace de TikTok aún no está configurado.')}});
const yo=async()=>(await sb.auth.getUser()).data.user;
async function perfil(){const u=await yo(),{data:p}=await sb.from('perfiles').select().eq('id',u.id).maybeSingle();
abre(`<h2>Mi perfil</h2><img class="avatar" id="prev" src="${esc(p?.foto||'assets/bot.png')}" alt="Foto de perfil"><p>${esc(u.email)}</p><input type="file" id="foto" accept="image/png,image/jpeg,image/webp" aria-label="Foto"><input id="nom" placeholder="Nombre" value="${esc(p?.nombre)}"><input id="tel" placeholder="WhatsApp" value="${esc(p?.whatsapp)}"><button class="btn" id="guarda">Guardar</button><p id="est" role="status"></p>`);
$('#foto').onchange=e=>{const f=e.target.files[0];if(f)$('#prev').src=URL.createObjectURL(f)};
$('#guarda').onclick=async()=>{let foto=p?.foto??null;const f=$('#foto').files[0];
if(f){const ruta=u.id+'/foto',{error}=await sb.storage.from('avatars').upload(ruta,f,{upsert:true,contentType:f.type});if(error)return $('#est').textContent='La foto debe ser JPG, PNG o WebP de hasta 2 MB.';foto=sb.storage.from('avatars').getPublicUrl(ruta).data.publicUrl+'?v='+Date.now()}
const{error}=await sb.from('perfiles').upsert({id:u.id,nombre:$('#nom').value,whatsapp:$('#tel').value,foto});$('#est').textContent=error?'No se pudo guardar.':'Perfil guardado.'}}
async function chat(cliente){const u=await yo();cliente=cliente||u.id;
abre('<h2>Chat privado</h2><div id="msgs" style="height:45vh;overflow:auto"></div><input id="txtm" maxlength="1000" placeholder="Escribe tu mensaje"><input type="file" id="adj" aria-label="Adjuntar archivo (máx. 5 MB)"><button class="btn" id="envia">Enviar</button>');
const vistos=new Set(),pon=m=>{const c=$('#msgs');if(!c||m.cliente!=cliente||vistos.has(m.id))return;vistos.add(m.id);c.insertAdjacentHTML('beforeend',`<p><small>${m.autor==u.id?'Tú':m.autor==m.cliente?'Cliente':'CODECK HN'}, ${new Date(m.creado).toLocaleString('es-HN')}</small><br>${esc(m.texto)}${m.archivo?' <a>Descargar archivo</a>':''}</p>`);if(m.archivo){const a=c.lastElementChild.querySelector('a');sb.storage.from('adjuntos').createSignedUrl(m.archivo,3600,{download:true}).then(r=>a.href=r.data?.signedUrl||'#')}c.scrollTop=c.scrollHeight};
if(canal)sb.removeChannel(canal);
canal=sb.channel('chat-'+cliente).on('postgres_changes',{event:'INSERT',schema:'public',table:'mensajes',filter:'cliente=eq.'+cliente},x=>{pon(x.new);if(x.new.autor!=u.id&&document.hidden&&window.Notification?.permission=='granted')new Notification('Nuevo mensaje en CODECK HN')}).subscribe();
const{data}=await sb.from('mensajes').select().eq('cliente',cliente).order('id',{ascending:false}).limit(200);(data||[]).reverse().forEach(pon);
window.Notification?.requestPermission();
$('#envia').onclick=async()=>{const i=$('#txtm'),fi=$('#adj'),file=fi.files[0];let texto=i.value.trim(),archivo=null;if(!texto&&!file)return;if(file){archivo=cliente+'/'+crypto.randomUUID()+'-'+file.name.replace(/[^\w.-]/g,'_');const up=await sb.storage.from('adjuntos').upload(archivo,file);if(up.error)return alert('No se pudo subir (máx. 5 MB; imagen, PDF o ZIP).');texto=texto||file.name.slice(0,200)}const{data,error}=await sb.from('mensajes').insert({cliente,texto,archivo}).select().single();if(error)alert('No se pudo enviar.');else{pon(data);i.value='';fi.value=''}}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(!x)return;if(x=='bot')return bot();$('#cuenta').close();x=='chat'?chat():perfil()});
sb?.from('ajustes').select('datos').eq('id',1).maybeSingle().then(({data})=>{const d=data?.datos||{};if(d.faq)faq=d.faq;
if(/^https:\/\//.test(d.tiktok)){document.querySelectorAll('.tk').forEach(a=>a.href=d.tiktok)}
if(d.extras)EXTRAS.splice(0,EXTRAS.length,...d.extras.split(',').map(s=>esc(s.trim())).filter(Boolean));
(d.categorias||'').split('\n').forEach(l=>{const i=l.indexOf(':');if(i>0&&l.slice(i+1).trim())CAT[l.slice(0,i).trim()]=l.slice(i+1).trim()});
$('footer').innerHTML=esc(d.empresa||'CODECK HN')+['instagram','facebook'].filter(k=>/^https:\/\//.test(d[k])).map(k=>` <a href="${esc(d[k])}" target="_blank" rel="noopener" aria-label="${k}"><i class="fa-brands fa-${k}"></i></a>`).join('');
if(d.portafolio)$('#proyectos .rejilla').innerHTML=d.portafolio.split('\n').map(l=>{const[t,x,img]=l.split('|');return`<article>${/^https:\/\//.test(img)?`<img src="${esc(img)}" alt="${esc(t)}" style="width:100%;border-radius:8px">`:''}<h3>${esc(t)}</h3><p>${esc(x)}</p></article>`}).join('')});
