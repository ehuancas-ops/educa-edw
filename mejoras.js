// EDUCA EDW - mejoras: fondo animado, cursos 1-6, progreso y juego
const $=s=>document.querySelector(s),LS=k=>JSON.parse(localStorage.getItem(k)||'{}');
// [título, texto, puntos, pregunta, opciones, correcta]
const C={
1:{t:'Computación en la Educación',e:'🖥️',m:[
['La computadora en el aula','La computadora amplía las posibilidades del docente: presenta información, permite practicar y registrar avances.',['Apoya, no reemplaza al docente','Facilita práctica y retroalimentación','Requiere objetivos pedagógicos claros'],'¿Cuál es el rol correcto de la computadora en clase?',['Reemplazar al docente','Apoyar los objetivos de aprendizaje','Solo entretener'],1],
['Software educativo','Son programas diseñados para enseñar: tutoriales, simuladores, juegos y herramientas de creación.',['Tutoriales y ejercicios','Simuladores y laboratorios virtuales','Herramientas de creación'],'Un simulador de experimentos es un ejemplo de:',['Virus informático','Software educativo','Hardware'],1],
['Ciudadanía digital','Es el uso responsable, seguro y ético de internet: privacidad, derechos de autor y respeto en línea.',['Protege tus datos','Respeta los derechos de autor','Verifica las fuentes'],'Al usar una imagen de internet debes:',['Copiarla sin citar','Verificar la licencia y citar la fuente','Quitar al autor'],1]]},
2:{t:'Didáctica de la Educación Tecnológica',e:'🧠',m:[
['Planificar con propósito','Toda sesión parte de un propósito de aprendizaje, una competencia y evidencias observables.',['Propósito','Competencia y desempeños','Evidencias y criterios'],'¿Qué se define primero al planificar?',['El propósito de aprendizaje','El color de la ficha','La hora del recreo'],0],
['Estrategias activas','El estudiante construye su aprendizaje con proyectos, retos y trabajo colaborativo.',['Aprendizaje basado en proyectos','Aula invertida','Trabajo en equipo'],'En el aula invertida el estudiante:',['Revisa el contenido antes de la clase','Solo escucha','Evita practicar'],0],
['Evaluación formativa','Evaluar para mejorar: retroalimentación continua con rúbricas y listas de cotejo.',['Criterios claros','Retroalimentación oportuna','Autoevaluación'],'La evaluación formativa se realiza:',['Solo al final del año','Durante el proceso de aprendizaje','Nunca'],1]]},
3:{t:'Herramientas Digitales para la Educación',e:'🛠️',m:[
['Google Workspace','Docs, Sheets, Forms y Classroom permiten crear, compartir y colaborar en tiempo real.',['Docs: redactar','Forms: encuestas y pruebas','Classroom: organizar el aula'],'¿Qué herramienta sirve para crear encuestas?',['Google Forms','Paint','Bloc de notas'],0],
['Diseño visual con Canva','Canva facilita infografías, presentaciones y fichas con plantillas listas.',['Elige una plantilla','Mantén pocos textos','Usa colores coherentes'],'Un buen diseño educativo debe ser:',['Recargado','Claro y ordenado','Sin imágenes'],1],
['Gamificación y cuestionarios','Wayground (Quizizz) o Genially motivan con puntos, retos y retroalimentación inmediata.',['Puntos y retos','Retroalimentación inmediata','Repaso divertido'],'Gamificar significa:',['Usar mecánicas de juego para aprender','Jugar sin objetivo','Evitar evaluar'],0]]},
4:{t:'Diseño de Recursos Digitales Educativos',e:'🎨',m:[
['Principios de diseño','Contraste, jerarquía, alineación y repetición hacen que un recurso se entienda rápido.',['Contraste','Jerarquía visual','Coherencia'],'La jerarquía visual sirve para:',['Destacar lo más importante','Adornar','Ocultar información'],0],
['Recursos interactivos','Videos, quizzes y actividades arrastrables aumentan la participación.',['Videos cortos','Quizzes','Juegos de memoria'],'Un recurso interactivo:',['Permite al estudiante participar','Solo se lee','Es imposible de evaluar'],0],
['Accesibilidad','Un recurso accesible puede ser usado por todos: textos legibles, descripciones de imagen y subtítulos.',['Texto alternativo','Subtítulos','Buen contraste'],'Los subtítulos en un video ayudan a:',['Más personas a comprenderlo','Aumentar el peso','Nada'],0]]},
5:{t:'Gestión de Aulas Virtuales',e:'🏫',m:[
['Organización del aula','Un aula virtual ordenada tiene secciones claras, fechas visibles y materiales por semana.',['Estructura por unidades','Fechas claras','Materiales etiquetados'],'Un aula virtual eficaz se organiza:',['Con secciones claras','Sin orden','Con archivos sueltos'],0],
['Comunicación y tutoría','Anuncios, foros y mensajes mantienen el vínculo con los estudiantes.',['Anuncios breves','Foros de dudas','Respuestas oportunas'],'Un foro de dudas sirve para:',['Resolver consultas de forma colaborativa','Subir memes','Cerrar el curso'],0],
['Seguimiento en línea','Se revisan entregas, participación y avances para apoyar a quien lo necesite.',['Registro de entregas','Alertas de avance','Retroalimentación'],'El seguimiento permite:',['Detectar quién necesita apoyo','Ignorar entregas','Eliminar tareas'],0]]},
6:{t:'Innovación y Proyectos Educativos',e:'🚀',m:[
['Detectar necesidades','Todo proyecto nace de un problema real: observa, pregunta y prioriza.',['Observar el contexto','Entrevistar','Priorizar'],'Un proyecto educativo empieza con:',['Una necesidad real','Un logotipo','Un presupuesto'],0],
['Prototipar y probar','Se crea una versión simple, se prueba con usuarios y se mejora.',['Prototipo rápido','Prueba con estudiantes','Mejora continua'],'Un prototipo es:',['Una versión inicial para probar','El producto final perfecto','Un informe'],0],
['Presentar y reflexionar','Se comunican los resultados con claridad y se reflexiona sobre lo aprendido.',['Mensaje claro','Evidencias','Autoevaluación'],'Reflexionar al final permite:',['Aprender de la experiencia','Olvidar el proyecto','Cambiar notas'],0]]}};
const J=[['TIC','Tecnologías de la Información y Comunicación'],['LMS','Aula virtual para gestionar cursos'],['Rúbrica','Criterios para evaluar un producto'],['Gamificación','Mecánicas de juego para aprender'],['Evaluación formativa','Retroalimentación durante el proceso'],['Scratch','Programación por bloques']];

function ir(id,e){if(e)e.preventDefault();ocultarPantallas();document.querySelectorAll('.aula,.pagina-modulo,.pagina-recursos,.pagina-extra').forEach(x=>x.style.display='none');$(id).style.display='block';scrollTo(0,0);if(id=='#aula')prog()}
function pagina(id,sub,html){let s=$('#'+id);if(!s){s=document.createElement('section');s.id=id;s.className='pagina-extra';document.body.append(s)}
 s.innerHTML=`<header class="cabecera-aula"><div class="logo-aula"><span class="logo-icono">E</span><div class="logo-texto"><strong>EDUCA EDW</strong><small>${sub}</small></div></div><nav class="menu-aula"><a href="#" onclick="ir('#aula',event)">← Volver a cursos</a></nav></header><main class="caja">${html}</main>`;ir('#'+id)}
function abrirCurso(n,i=0){const c=C[n],P=LS('edwProg'),m=c.m[i],d=c.m.filter((_,j)=>P[n+'-'+j]).length;
 pagina('paginaCurso',c.t,`<div class="banner-modulo"><div class="icono-modulo">${c.e}</div><div class="texto-banner-modulo"><span>CURSO ${n} · ${d}/${c.m.length} módulos completados</span><h1>${c.t}</h1></div></div>
 <div class="pestanas">${c.m.map((x,j)=>`<button class="${j==i?'act':''}" onclick="abrirCurso(${n},${j})">${P[n+'-'+j]?'✅':'📘'} Módulo ${j+1}</button>`).join('')}</div>
 <article class="recurso-card"><h2>${m[0]}</h2><p>${m[1]}</p><ul>${m[2].map(k=>`<li>${k}</li>`).join('')}</ul>${n==1&&i==0?'<button class="boton-recurso" onclick="abrirModuloComputacion()">▶ Ver video y lectura</button>':''}</article>
 <article class="recurso-card"><span class="etiqueta-actividad">ACTIVIDAD</span><h3>${m[3]}</h3>${m[4].map((o,k)=>`<button class="opt" onclick="resp(${n},${i},${k},this)">${o}</button>`).join('')}<p id="fb"></p></article>
 <button class="boton-recurso" onclick="abrirJuego()">🎮 Jugar y repasar</button>`)}
function resp(n,i,k,b){const ok=k==C[n].m[i][5];b.classList.add(ok?'ok':'mal');$('#fb').textContent=ok?'¡Correcto! Módulo completado ✅':'Casi. Inténtalo de nuevo 💪';
 if(ok){const P=LS('edwProg');P[n+'-'+i]=1;localStorage.setItem('edwProg',JSON.stringify(P));setTimeout(()=>abrirCurso(n,i),900)}}
function prog(){const t=Object.values(C).reduce((a,c)=>a+c.m.length,0),d=Object.keys(LS('edwProg')).length,p=Math.round(d/t*100);let e=$('#progresoGlobal');
 if(!e){e=document.createElement('div');e.id='progresoGlobal';$('.bienvenida-estudiante').after(e)}
 e.innerHTML=`<strong>📈 Tu progreso: ${d} de ${t} módulos (${p}%)</strong><div class="barra"><i style="width:${p}%"></i></div>`}
function abrirJuego(e){if(e)e.preventDefault();
 pagina('paginaJuego','Juego de repaso',`<div class="banner-modulo"><div class="icono-modulo">🎮</div><div class="texto-banner-modulo"><span>JUEGO DE MEMORIA</span><h1>Une cada concepto con su definición</h1><p>Movimientos: <b id="mov">0</b> · Mejor marca: <b>${localStorage.getItem('edwMejor')||'—'}</b></p></div></div><div id="tablero"></div><p id="fb"></p><button class="boton-recurso" onclick="abrirJuego()">🔄 Reiniciar</button>`);
 const cs=J.flatMap((p,i)=>[[i,p[0]],[i,p[1]]]).sort(()=>Math.random()-.5),t=$('#tablero');let a=null,lock=0,mv=0,ok=0;
 t.innerHTML=cs.map((c,k)=>`<button class="carta" data-k="${k}">${c[1]}</button>`).join('');
 t.onclick=e=>{const b=e.target.closest('.carta');if(!b||lock||b===a||b.classList.contains('par'))return;b.classList.add('vol');if(!a){a=b;return}
  $('#mov').textContent=++mv;
  if(cs[a.dataset.k][0]==cs[b.dataset.k][0]){a.classList.add('par');b.classList.add('par');a=null;
   if(++ok==J.length){const m=+localStorage.getItem('edwMejor')||99;if(mv<m)localStorage.setItem('edwMejor',mv);$('#fb').textContent=`🏆 ¡Lo lograste en ${mv} movimientos!`}}
  else{lock=1;setTimeout(()=>{a.classList.remove('vol');b.classList.remove('vol');a=null;lock=0},900)}}}
function volverCursos(e){ir('#aula',e)}
function volverCursosDesdeRecursos(e){ir('#aula',e)}
// Fondo animado educativo
(function(){const cv=document.createElement('canvas');cv.id='fondo';document.body.prepend(cv);const x=cv.getContext('2d'),S=['📚','✏️','💡','🎓','π','∑','</>','A+','🔬','🧠','{ }','💻','√x'];let P=[];
 function R(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(36,innerWidth/36|0)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,s:16+Math.random()*20,v:.25+Math.random()*.5,r:Math.random()*6,w:(Math.random()-.5)*.012,f:Math.random()*6,c:S[Math.random()*S.length|0]}))}
 function T(){x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.y-=p.v;p.f+=.012;p.r+=p.w;if(p.y<-40){p.y=cv.height+40;p.x=Math.random()*cv.width}
  x.save();x.globalAlpha=.3;x.translate(p.x+Math.sin(p.f)*25,p.y);x.rotate(p.r);x.font=p.s+'px "Segoe UI Emoji","Segoe UI",sans-serif';x.fillStyle='#2563eb';x.fillText(p.c,0,0);x.restore()});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)requestAnimationFrame(T)}
 addEventListener('resize',R);R();T();
 const m=$('.submenu-modulos');if(m)m.insertAdjacentHTML('beforeend','<a href="#" onclick="abrirJuego(event)">🎮 Juego de repaso</a>')})();
