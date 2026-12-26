const DIS=[['Restaurante','Sabor de Casa','Ver menú','#ff6b35','#2b0f08','🍽️',['Platillo del día','Parrilladas','Bebidas']],
['Barbería','Corte Fino','Reservar cita','#e8b64c','#14110c','💈',['Corte clásico','Barba','Corte y cejas']],
['Car Wash','Brillo Total','Agendar lavado','#22c3ff','#04203a','🚗',['Lavado básico','Lavado completo','Encerado']],
['Tienda de ropa','Moda Viva','Ver colección','#ff4f9a','#2a0a1c','👗',['Damas','Caballeros','Niños']],
['Clínica','Vida Sana','Pedir cita','#2fd3a5','#06261f','🩺',['Consulta general','Pediatría','Laboratorio']],
['Venta de tecnología','Zona Tech','Ver catálogo','#8b7bff','#100c2e','💻',['Laptops','Teléfonos','Accesorios']],
['Gimnasio','Fuerza Fit','Ver membresías','#c8ff2e','#101505','🏋️',['Pesas','Cardio','Clases']],
['Hotel','Vista Real','Reservar','#f2c98a','#1d1720','🏨',['Habitación doble','Suite','Desayuno']]];
const movil=([c,n,b,a,f,i,l])=>`<div class="movil" style="--a:${a};--f:${f}"><div class="portada"><span>${i}</span><strong>${n}</strong><small>${c}</small></div>${l.map(x=>`<div class="fila">${x}<em>›</em></div>`).join('')}<div class="accion">${b}</div></div>`;
const hero=$('.hero');hero.insertAdjacentHTML('beforeend',`<div class="escena">${movil(DIS[0])}</div>`);
let n=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!$('.escena .marcada'))$('.escena').innerHTML=movil(DIS[++n%DIS.length])},3500);
$('#servicios').insertAdjacentHTML('afterend',`<section id="disenos"><h2>Diseños para tu negocio</h2><p>Ejemplos demostrativos. Elige uno y lo adaptamos con tu logo, colores y fotos.</p><div class="galeria">${DIS.map((d,i)=>`<figure>${movil(d)}<figcaption><button class="btn" data-dis="${i}">Personalizar diseño</button></figcaption></figure>`).join('')}</div></section>
<section class="mapa"><h2>Tu web en tu perfil de Google Maps</h2><p>Cuando tu página esté publicada, agrega su enlace en el campo de sitio web de tu Perfil de Negocio de Google. Así quien te encuentre en el mapa podrá ver tus servicios y escribirte.</p><button class="btn" data-plan="1">Quiero mi página</button></section>`);
$('#disenos').addEventListener('click',e=>{const boton=e.target.closest('[data-dis],.movil');if(!boton)return;const fig=boton.closest('figure'),d=DIS[[...fig.parentNode.children].indexOf(fig)];
if(est.r.cat!=d[0])for(const k in est.r)if(!parse(BASE).some(p=>p.q==k))delete est.r[k];
est.r.cat=d[0];est.r.obs=`Diseño elegido: ${d[1]} (${d[0]})`;est.fijo=true;est.i=0;abrir(1)});
document.querySelectorAll('#disenos .accion').forEach(x=>{x.textContent='Cotizar web';x.tabIndex=0;x.setAttribute('role','button');x.onkeydown=e=>{if(e.key=='Enter')x.click()}});

const C={n:['#ff6b35','#2b0f08'],o:['#e8b64c','#14110c'],c:['#22c3ff','#04203a'],r:['#ff4f9a','#2a0a1c'],v:['#2fd3a5','#06261f'],m:['#8b7bff','#100c2e'],l:['#c8ff2e','#101505']};
const tel=t=>{const[col,i,titulo,sub,filas,boton]=t.split('|');return movil([sub,titulo,boton,...C[col],i,filas.split(',')])};
const pon=(sel,datos,donde='afterbegin')=>document.querySelectorAll(sel).forEach((el,i)=>datos[i]&&el.insertAdjacentHTML(donde,`<div class="arte">${tel(datos[i])}</div>`));
pon('#servicios article',['c|🌐|Tu sitio|Página web|Inicio,Nosotros,Contacto|Visitar','r|🛒|Tu tienda|Tienda digital|Catálogo,Carrito,Pedidos|Comprar','m|📊|Tu sistema|Gestión|Inventario,Citas,Reportes|Abrir panel','v|🧩|A tu medida|Integraciones|Pagos,WhatsApp,Mapa|Conectar']);
pon('#proyectos article',['n|🍽️|La Mesa|Menú digital|Entradas,Platos fuertes,Postres|Pedir','o|💈|El Barbero|Agenda|Hoy,Mañana,Sábado|Reservar','m|💻|Tecno HN|Catálogo|Laptops,Celulares,Audio|Ver stock']);
pon('#proceso li',['c|💬|Tu idea|Paso 1|Negocio,Funciones,Colores|Enviar','o|🧾|Cotización|Paso 2|Plan,Extras,Precio|Aprobar','r|🎨|Diseño|Paso 3|Logo,Colores,Secciones|Construir','m|🔍|Revisión|Paso 4|Textos,Fotos,Ajustes|Dar visto bueno','l|🚀|Entrega|Paso 5|Publicada,En celular,En tu mapa|Ver mi web']);
pon('#faq h2',['v|🙋|¿Dudas?|Te ayudamos|Planes,Precios,Tu cuenta|Preguntar'],'afterend');
pon('#contacto h2',['l|🤝|Hablemos|CODECK HN|WhatsApp,TikTok,Chat privado|Escribir'],'afterend');
$('.mapa').insertAdjacentHTML('beforeend',`<div class="pasos">${[['🔎','Te buscan','Un cliente busca un negocio como el tuyo.'],['📍','Te encuentran','Abre tu perfil en el mapa.'],['🌐','Visitan tu web','Toca el enlace y ve tus servicios.'],['💬','Te escriben','Consulta o pide por WhatsApp.']].map(p=>`<div><b>${p[0]}</b><strong>${p[1]}</strong><p>${p[2]}</p></div>`).join('')}</div>
<div class="plano" role="img" aria-label="Ejemplo ilustrativo de un negocio en un mapa"><div class="buscar">🔎 gimnasio cerca de mí</div><i class="ruta"></i><span class="pin">📍</span><span class="pin p2">📌</span><span class="pin p3">📌</span><span class="yo"></span><div class="ficha"><div class="foto">🏋️</div><strong>Tu negocio</strong><p>★★★★★ <small>Ejemplo</small></p><span class="web">🌐 Sitio web</span> <span>🧭 Cómo llegar</span> <span>📞 Llamar</span></div></div>`);

const cara='<img class="mini" src="assets/bot.png" alt="" onerror="this.outerHTML=\'🤖\'">';
const chatbox=document.body.appendChild(document.createElement('div'));chatbox.id='asistente';chatbox.hidden=true;
chatbox.innerHTML=`<header>${cara}<strong>Asistente CODECK HN</strong><button class="x" aria-label="Cerrar">✕</button></header><div class="hilo" aria-live="polite"></div><input placeholder="Escribe tu duda..." aria-label="Escribe tu duda y presiona Enter" enterkeyhint="send">`;
const hilo=chatbox.querySelector('.hilo'),duda=chatbox.querySelector('input');
const lista=()=>faq.split('\n').filter(l=>l.includes('|')&&l[0]!='#').map(l=>l.split('|'));
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f¿?¡!.,]/g,'');
const di=(h,c='burbuja')=>{hilo.insertAdjacentHTML('beforeend',`<div class="${c}">${h}</div>`);return hilo.lastElementChild};
const opciones=l=>l.forEach(([q,r])=>{const d=di(esc(q),'preg');d.tabIndex=0;d.setAttribute('role','button');d.onclick=()=>responde(q,r);d.onkeydown=e=>{if(e.key=='Enter')d.onclick()}});
function responde(q,r){di(esc(q),'burbuja mia');const b=di(esc(r));di('<button class="linea" data-plan="1">Cotizar</button> <button class="linea" data-wa="">WhatsApp</button> <button class="linea" data-mas>Más preguntas</button>','acciones');b.scrollIntoView({block:'nearest'})}
duda.onkeydown=e=>{if(e.key!='Enter'||!duda.value.trim())return;const t=duda.value.trim(),w=llano(t).split(/\s+/).filter(x=>x.length>3);duda.value='';
const res=lista().map(p=>[w.filter(x=>llano(p[0]).includes(x)).length,p]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,4).map(x=>x[1]);
di(esc(t),'burbuja mia');const b=di(res.length?'Encontré estas preguntas:':'No tengo esa respuesta. Escríbenos por WhatsApp.');res.length?opciones(res):di('<button class="linea" data-wa="">WhatsApp</button>','acciones');b.scrollIntoView()};
chatbox.addEventListener('click',e=>{if(e.target.closest('.x,[data-plan]'))chatbox.hidden=true;else if('mas'in e.target.dataset)opciones(lista())});
bot=function(){chatbox.hidden=!chatbox.hidden;if(!hilo.children.length){di('¡Hola! Soy el asistente de CODECK HN. Elige una pregunta o escribe tu duda 👇');opciones(lista())}};

document.querySelectorAll('.tk').forEach(a=>a.href=CONFIG.tiktok);

mensaje=function(){const r=est.r,v=q=>r[q]||'',P=ajustes.planes[est.plan],base=parse(BASE).map(p=>p.q),todas=preguntas().filter(p=>!p.k&&!base.includes(p.q)&&r[p.q]&&r[p.q]!='No');
const si=todas.filter(p=>r[p.q]=='Sí').map(p=>'✅ '+p.q.replace(/[¿?]/g,'').replace(/^(Quieres|Necesitas) /,'')),otros=todas.filter(p=>r[p.q]!='Sí').map(p=>`▪️ ${p.q} ${r[p.q]}`);
const bloque=(t,l)=>l.length?`\n*${t}*\n${l.join('\n')}\n`:'',dato=(e,q)=>v(q)?`${e} ${v(q)}`:'';
return`Hola, CODECK HN. Un cordial saludo.\n\nMe interesaría crear una página web para mi negocio. Comparto la información:\n\n📦 *PLAN ${P.nombre.toUpperCase()}*\n🏪 ${v('¿Cuál es el nombre de tu negocio?')} (${v('cat')})\n`+
bloque('Lo que necesito',si)+bloque('Detalles',otros)+bloque('Adicionales',est.extras.map(x=>'➕ '+x))+
bloque('Mi negocio',base.slice(1).filter(q=>r[q]&&!/WhatsApp|correo/.test(q)&&q!=base[0]).map(q=>`▪️ ${q} ${r[q]}`))+
bloque('Contacto',[dato('📱','¿Cuál es tu WhatsApp?'),dato('✉️','¿Cuál es tu correo?')].filter(Boolean))+(r.obs?`\n📝 ${r.obs}\n`:'')+'\n¿Podrían brindarme una cotización y el tiempo estimado de entrega? Quedo atento. Muchas gracias.'};
function imagen(){const c=document.createElement('canvas'),g=c.getContext('2d'),W=900;g.font='28px sans-serif';
const lineas=[];mensaje().replace(/\*/g,'').split('\n').forEach(p=>{let l='';p.split(' ').forEach(w=>{if(g.measureText(l+w).width>W-100){lineas.push(l);l=''}l+=w+' '});lineas.push(l)});
c.width=W;c.height=190+lineas.length*40;g.fillStyle='#070b1d';g.fillRect(0,0,W,c.height);g.fillStyle='#d4ff32';g.fillRect(0,0,W,12);g.font='bold 52px sans-serif';g.fillText('CODECK HN',50,95);
g.font='28px sans-serif';g.fillStyle='#eef2ff';lineas.forEach((l,i)=>g.fillText(l,50,160+i*40));
c.toBlob(async b=>{const f=new File([b],'cotizacion-codeck.png',{type:'image/png'});if(navigator.canShare?.({files:[f]}))return navigator.share({files:[f]}).catch(()=>{});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click()})}
new MutationObserver(()=>{const w=$('#paso [data-wa]');if(w&&!$('#img')){w.insertAdjacentHTML('afterend',' <button class="linea" id="img">Compartir como imagen</button>');$('#img').onclick=imagen}}).observe($('#paso'),{childList:true});
new MutationObserver(async()=>{if(!$('#salir')||$('#irAdmin'))return;const{data}=await sb.rpc('es_admin');if(data&&$('#salir')&&!$('#irAdmin'))$('#salir').insertAdjacentHTML('beforebegin','<a class="btn" id="irAdmin" href="admin.html">Panel administrativo</a> ')}).observe($('#panel'),{childList:true});
