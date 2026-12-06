import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Check, Phone, MapPin, Clock3, ShieldCheck, Wrench, CarFront, Sparkles, Award, Zap, Camera, Instagram, CircleHelp, Paintbrush, Hammer, Star, ScanSearch, ClipboardCheck, ShieldCheck as ShieldCheckIcon, ZoomIn, MessageCircle, Quote } from 'lucide-react';

// PERSONALIZACIÓN: reemplazá estos datos por los del taller de tu cliente.
const BUSINESS = {
  // Completar únicamente con datos reales antes de publicar.
  name: 'TALLER', suffix: 'PDR', city: '',
  phoneDisplay: '', whatsapp: '', address: '', hours: '', maps: '', instagram: '',
};
const wa = (message = 'Hola, quiero solicitar un presupuesto para mi vehículo.') => BUSINESS.whatsapp ? `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}` : '/#contacto';
const services = [
  { n:'01', icon: <Wrench />, title:'Sacabollos sin pintar', desc:'Reparación de bollos conservando la pintura original cuando el daño lo permite.', detail:'Técnica PDR de precisión', slug:'sacabollos-sin-pintar' },
  { n:'02', icon: <CarFront />, title:'Reparación de granizo', desc:'Evaluación de techo, capot, baúl y laterales para definir la reparación adecuada.', detail:'Revisión panel por panel', slug:'reparacion-de-granizo' },
  { n:'03', icon: <Paintbrush />, title:'Chapa y pintura', desc:'Cuando el daño no admite PDR, evaluamos una reparación tradicional de carrocería.', detail:'Según el estado del vehículo', slug:'chapa-y-pintura' },
];
const faqs = [
  ['¿Qué es la técnica PDR?', 'Es una técnica de reparación de abolladuras que trabaja desde la parte interna del panel, cuando el daño lo permite, sin necesidad de repintar.'],
  ['¿Todos los bollos se pueden reparar sin pintar?', 'No. Depende del tamaño, profundidad, ubicación del daño y estado de la pintura. Revisamos cada caso antes de confirmar si es viable.'],
  ['¿Cuánto demora una reparación?', 'El tiempo depende de la cantidad y complejidad de los daños. Después de revisar fotos o el vehículo te indicamos un plazo estimado.'],
  ['¿Cómo puedo pedir un presupuesto?', 'Envianos fotos claras del daño por WhatsApp, junto con marca y modelo del vehículo. Te orientamos sobre los próximos pasos.'],
  ['¿Trabajan con turnos?', 'Sí. Coordinamos la recepción del vehículo según el tipo de trabajo y la disponibilidad del taller.'],
];
function WhatsAppIcon({size=24,...props}) { return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.224-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.58-.487-.501-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.298-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.032-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26C2.168 6.343 6.61 1.9 12.054 1.9c2.637 0 5.116 1.029 6.98 2.895a9.82 9.82 0 0 1 2.891 6.986c-.002 5.449-4.44 9.892-9.875 9.892M20.52 3.48A11.82 11.82 0 0 0 12.05 0C5.5 0 .17 5.33.167 11.882c0 2.095.547 4.14 1.588 5.945L.068 24l6.335-1.662a11.9 11.9 0 0 0 5.642 1.437h.005c6.549 0 11.879-5.33 11.882-11.883A11.82 11.82 0 0 0 20.52 3.48"/></svg> }
const servicePhotos = {
  'sacabollos-sin-pintar': '/servicios/sacabollos-sin-pintar.webp',
  'reparacion-de-granizo': '/servicios/reparacion-de-granizo.webp',
  'chapa-y-pintura': '/servicios/chapa-y-pintura.webp',
  'detailing': '/servicios/detailing.webp',
  'pulido-y-lustrado': '/servicios/pulido-y-lustrado.webp',
  'restauracion': '/servicios/restauracion.webp',
};
function CloudIcon(){ return <Zap /> }
function Logo(){ return <a className="logo" href={window.location.pathname==='/'?'#inicio':'/#inicio'}><span className="logo-mark">✳</span><span>{BUSINESS.name}<b>{BUSINESS.suffix}</b></span></a> }
function SectionHead({title, center=false}) { return <div className={`section-head ${center?'center':''}`}><h2>{title}</h2></div> }


const serviceDetails = {
  'sacabollos-sin-pintar': {
    lead:'Reparamos abolladuras conservando la pintura original cuando el daño lo permite.',
    introTitle:'Cómo sacamos bollos sin pintar',
    intro:'La técnica PDR permite recuperar la forma original de la chapa trabajando sobre la parte interna del panel, sin repintar. Es una alternativa para bollos y marcas puntuales cuando la pintura no está saltada ni quebrada.',
    whenTitle:'Cuándo conviene y cuándo no',
    good:['Bollos pequeños y medianos con pintura sana.','Marcas de estacionamiento y golpes leves.','Daños donde se puede acceder a la parte posterior del panel.'],
    bad:['Pintura saltada, cuarteada o con óxido.','Pliegues muy marcados o bordes comprometidos.','Daños que requieren reemplazo o reparación de chapa tradicional.'],
    steps:[['Revisión','Evaluamos tamaño, profundidad, ubicación y estado de la pintura.'],['Acceso','Definimos cómo acceder al panel sin dañar componentes.'],['Reparación','Trabajamos la chapa de forma gradual y controlada.'],['Control','Revisamos reflejos y terminación antes de entregar.']],
    faq:[['¿Siempre se puede reparar sin pintar?','No. Depende del daño y del estado de la pintura. Primero revisamos el vehículo o las fotos.'],['¿Se nota la reparación?','Cuando el daño es apto y el trabajo se realiza correctamente, se conserva la pintura original.'],['¿Qué tengo que enviar para cotizar?','Fotos generales y de cerca, además de marca, modelo y año del vehículo.']]
  },
  'reparacion-de-granizo': {
    lead:'Evaluamos cada panel y recuperamos la carrocería después de una tormenta de granizo.',
    introTitle:'Cómo se repara un auto granizado',
    intro:'La reparación de granizo requiere revisar capot, techo, baúl y laterales. Según la profundidad, cantidad y ubicación de los bollos, se determina si es posible aplicar PDR o si algún sector necesita chapa y pintura.',
    whenTitle:'Qué se revisa en cada panel',
    good:['Cantidad y distribución de bollos.','Profundidad y tamaño de cada impacto.','Estado de la pintura y accesibilidad del panel.'],
    bad:['No todos los impactos admiten PDR.','Los daños en bordes, nervaduras o pliegues pueden requerir otro método.','La solución final se confirma después de una inspección.'],
    steps:[['Inspección','Revisamos el vehículo completo y registramos los sectores afectados.'],['Evaluación','Definimos qué paneles pueden repararse sin repintar.'],['Trabajo','Avanzamos panel por panel con la técnica adecuada.'],['Entrega','Controlamos la superficie y repasamos el resultado con vos.']],
    faq:[['¿Se puede reparar todo el auto sin pintar?','Depende de la intensidad del granizo y del estado de cada panel.'],['¿Tengo que llevar el auto al taller?','Para confirmar el alcance y el presupuesto, necesitamos inspeccionar los daños.'],['¿Puedo mandar fotos primero?','Sí. Las fotos sirven para una orientación inicial, aunque no reemplazan la revisión.']]
  },
  'chapa-y-pintura': {
    lead:'Reparamos daños de carrocería y trabajamos la terminación para integrar el panel.',
    introTitle:'Cuándo hace falta chapa y pintura',
    intro:'Cuando la chapa está deformada, la pintura se dañó o el golpe supera lo que permite una técnica sin repintado, se evalúa una reparación tradicional. El proceso contempla preparación de superficie, reparación y terminación.',
    whenTitle:'Qué incluye el trabajo',
    good:['Evaluación del panel y del alcance del daño.','Preparación y reparación de la superficie.','Aplicación de color y terminación según el caso.'],
    bad:['El trabajo puede variar según el tipo de golpe.','La igualación de color depende del tono y del estado de la pintura existente.','El plazo se confirma luego de revisar el vehículo.'],
    steps:[['Diagnóstico','Revisamos el daño y las piezas involucradas.'],['Preparación','Preparamos la superficie para una reparación prolija.'],['Pintura','Aplicamos el proceso de color y terminación correspondiente.'],['Revisión','Controlamos el acabado antes de la entrega.']],
    faq:[['¿Pueden reparar un solo panel?','Sí. Evaluamos si conviene reparar y pintar únicamente el sector afectado.'],['¿El color queda igual?','Buscamos una igualación adecuada considerando el color y el desgaste de la pintura.'],['¿Cuánto demora?','Depende del daño, los materiales y el trabajo necesario.']]
  },
  'detailing': {
    lead:'Limpieza y cuidado de superficies para mejorar el aspecto interior y exterior del vehículo.',
    introTitle:'Qué es el detailing',
    intro:'El detailing reúne procesos de limpieza profunda, descontaminado y cuidado de distintas superficies del auto. El tratamiento se define según el estado de la pintura, el interior y el uso del vehículo.',
    whenTitle:'Qué podemos trabajar',
    good:['Limpieza profunda de interior y tapizados.','Descontaminado de superficies exteriores.','Cuidado de plásticos, vidrios y terminaciones.'],
    bad:['No reemplaza reparaciones de pintura o chapa.','Las manchas o daños permanentes requieren evaluación.','El alcance depende del estado inicial del vehículo.'],
    steps:[['Revisión','Vemos el estado general y qué necesita atención.'],['Limpieza','Retiramos suciedad y contaminantes según cada superficie.'],['Tratamiento','Aplicamos el cuidado correspondiente a cada material.'],['Detalle final','Revisamos el resultado y los puntos trabajados.']],
    faq:[['¿Trabajan interior y exterior?','Podemos evaluar ambas partes y definir el alcance del servicio.'],['¿Se pueden quitar todas las manchas?','No siempre. Depende del tipo de mancha y del material.'],['¿Cuánto demora?','Varía según el tamaño del vehículo y el estado de las superficies.']]
  },
  'pulido-y-lustrado': {
    lead:'Tratamientos para mejorar el acabado de la pintura y recuperar brillo.',
    introTitle:'Qué buscamos con el pulido',
    intro:'El pulido trabaja sobre la capa superficial de la pintura para mejorar marcas leves y recuperar claridad y brillo. Antes de realizarlo se revisa el estado del barniz para definir un tratamiento adecuado.',
    whenTitle:'Cuándo tiene sentido',
    good:['Pérdida de brillo y marcas superficiales leves.','Opacidad y señales de uso cotidiano.','Pintura que necesita mejorar su terminación.'],
    bad:['No corrige golpes ni abolladuras.','Rayas profundas pueden requerir otro tipo de reparación.','El estado y espesor del barniz condicionan el tratamiento.'],
    steps:[['Evaluación','Revisamos la pintura y el estado del barniz.'],['Preparación','Limpiamos y preparamos la superficie.'],['Pulido','Aplicamos el proceso indicado para cada sector.'],['Protección','Revisamos el acabado y recomendamos cuidados.']],
    faq:[['¿El pulido elimina cualquier rayón?','No. Solo puede mejorar marcas compatibles con el estado y espesor del barniz.'],['¿Cuánto dura el resultado?','Depende del uso, lavado y mantenimiento posterior.'],['¿Se puede pulir cualquier auto?','Primero evaluamos el estado de la pintura.']]
  },
  'restauracion': {
    lead:'Un plan de trabajo a medida para recuperar y mejorar el estado general del vehículo.',
    introTitle:'Restauración y puesta en valor',
    intro:'Cada vehículo tiene una historia y un estado distinto. Por eso, una restauración comienza con una revisión general para identificar trabajos de carrocería, pintura y estética, y ordenar las prioridades.',
    whenTitle:'Cómo definimos el alcance',
    good:['Revisión del estado de carrocería y pintura.','Identificación de sectores que necesitan reparación.','Plan de trabajo según el objetivo y presupuesto.'],
    bad:['No todos los trabajos se pueden definir sin inspección.','Los tiempos dependen de las tareas y repuestos necesarios.','El alcance se acuerda antes de comenzar.'],
    steps:[['Revisión','Vemos el estado general y escuchamos qué querés lograr.'],['Propuesta','Ordenamos los trabajos y definimos prioridades.'],['Ejecución','Realizamos las tareas acordadas por etapas.'],['Entrega','Repasamos los trabajos realizados y el resultado.']],
    faq:[['¿Puedo restaurar solo algunas partes?','Sí. Podemos evaluar un trabajo parcial o por etapas.'],['¿Cómo se calcula el presupuesto?','Se define luego de revisar el estado del vehículo y el alcance.'],['¿Puedo llevar un auto de uso diario?','Sí. Evaluamos cada caso y las tareas que conviene realizar.']]
  }
};

function SiteHeader({detail=false}) {
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const prefix=detail?'/':'';
  const links=[['Inicio',`${prefix}#inicio`],['Servicios',`${prefix}#servicios`],['Trabajos',`${prefix}#trabajos`],['Nosotros',`${prefix}#nosotros`],['Contacto',`${prefix}#contacto`]];
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>28);
    update(); window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  return <header className={`topbar ${scrolled?'is-scrolled':''} ${detail?'detail-header':''}`}>
    <div className="nav-main"><div className="nav-wrap">
      <Logo/>
      <nav className={open?'nav-links open':'nav-links'} aria-label="Navegación principal">
        {links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-phone" href={wa()} target={BUSINESS.whatsapp?'_blank':undefined} rel={BUSINESS.whatsapp?'noreferrer':undefined}>
        <span className="nav-phone-icon"><Phone size={18}/></span>
        <span className="nav-phone-copy"><small>Consultas</small><b>{BUSINESS.phoneDisplay||'Hablemos de tu auto'}</b></span>
      </a>
      <button className="menu-toggle" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div></div>
  </header>;
}

function BeforeAfter({onZoom}){
  const [position,setPosition]=useState(50);
  const before='https://silrich.com.ar/__l5e/assets-v1/261cf830-f2ba-4aee-aa0a-cefe7508da0d/ba-1-antes.png';
  const after='https://silrich.com.ar/__l5e/assets-v1/39f506a7-b42d-4532-9371-846be19a9c12/ba-1-despues.png';
  return <figure className="ba-figure"><div className="ba-slider" style={{'--position':`${position}%`}}>
    <img className="ba-after" src={after} alt="Después de reparar la abolladura" draggable={false}/>
    <img className="ba-before" src={before} alt="Antes de reparar la abolladura" draggable={false}/>
    <span className="ba-label ba-left">ANTES</span><span className="ba-label ba-right">DESPUÉS</span>
    <button className="ba-zoom" type="button" onClick={()=>onZoom?.(after,'Después de la reparación')} aria-label="Ampliar imagen"><ZoomIn size={18}/></button>
    <div className="ba-divider" aria-hidden="true"><span className="ba-handle">↔</span></div>
    <input className="ba-range" type="range" min="0" max="100" step="1" value={position} onChange={e=>setPosition(Number(e.target.value))} aria-label="Comparar antes y después de la reparación" aria-valuetext={`${position}% antes, ${100-position}% después}`}/>
  </div><figcaption>Deslizá para comparar · Ejemplo de reparación</figcaption></figure>;
}

function ServiceDetailPage({service}) {
  const d=serviceDetails[service.slug];
  const related=services.filter(s=>s.slug!==service.slug).slice(0,3);
  const [faqOpen,setFaqOpen]=useState(0);
  return <>
    <SiteHeader detail/>
    <main className="service-detail-page">
      <section className="detail-hero"><div className="detail-hero-bg" style={{backgroundImage:`linear-gradient(90deg,rgba(0,0,0,.94),rgba(0,0,0,.72) 55%,rgba(0,0,0,.44)),url("${servicePhotos[service.slug]}")`}}/><div className="container detail-hero-inner"><h1>{service.title}</h1><p>{d.lead}</p><div className="hero-actions"><a className="btn btn-yellow" href={wa(`Hola, quiero pedir presupuesto por ${service.title}.`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={16}/> Consultar presupuesto</a><a className="btn btn-outline" href="/#servicios">Ver otros servicios <ArrowUpRight size={15}/></a></div></div></section>
      <section className="section detail-intro"><div className="container detail-intro-grid">{service.slug==='sacabollos-sin-pintar'?<BeforeAfter/>:<figure className="detail-photo service-photo"><img src={servicePhotos[service.slug]} alt={`Imagen ilustrativa de ${service.title.toLowerCase()}`} loading="lazy" decoding="async"/><figcaption>Imagen de referencia</figcaption></figure>}<div><SectionHead eyebrow="El servicio" title={d.introTitle}/><p>{d.intro}</p><p>La recomendación depende del estado real del vehículo. Revisamos cada caso y te explicamos qué conviene hacer antes de comenzar.</p></div></div></section>
      <section className="section detail-compare"><div className="container"><SectionHead eyebrow="Evaluación técnica" title={d.whenTitle} copy="Cada vehículo se evalúa de manera particular. Estos son algunos de los puntos que tenemos en cuenta." center/><div className="detail-columns"><article><h3><Check/> Cuándo es una buena opción</h3><ul>{d.good.map(x=><li key={x}>{x}</li>)}</ul></article><article><h3><CircleHelp/> Qué hay que revisar</h3><ul>{d.bad.map(x=><li key={x}>{x}</li>)}</ul></article></div><div className="detail-note"><b>¿No sabés qué necesita tu auto?</b><span>Mandanos fotos y te orientamos sobre el próximo paso.</span><a href={wa(`Hola, quisiera consultar por ${service.title}.`)} target="_blank" rel="noreferrer">Consultar por WhatsApp <ArrowUpRight size={14}/></a></div></div></section>
      <section className="section detail-process"><div className="container"><SectionHead eyebrow="Paso a paso" title={`Cómo trabajamos ${service.title}`} center/><div className="steps">{d.steps.map((s,i)=><div className="step" key={s[0]}><b>0{i+1}</b><div><h3>{s[0]}</h3><p>{s[1]}</p></div></div>)}</div></div></section>
      <section className="section detail-videos"><div className="container"><SectionHead eyebrow="Técnica y proceso" title={`Más sobre ${service.title}`} copy="Referencias visuales de los distintos trabajos de carrocería."/><div className="detail-video-grid">{services.map((item)=><article className="video-card" key={item.slug}><div className="video-frame"><img src={servicePhotos[item.slug]} alt={`Referencia visual de ${item.title.toLowerCase()}`} loading="lazy" decoding="async"/></div><div className="video-caption"><h3>{item.title}</h3></div></article>)}</div></div></section>
      <section className="section detail-faq"><div className="container faq-layout"><SectionHead eyebrow="Preguntas frecuentes" title={`Preguntas sobre ${service.title}`}/><div className="faq-list">{d.faq.map(([q,a],i)=><div className={`faq-item ${faqOpen===i?'active':''}`} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><b>{faqOpen===i?'−':'+'}</b></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div></section>
      <section className="section detail-related"><div className="container"><SectionHead eyebrow="Seguí explorando" title="Servicios relacionados"/><div className="detail-related-grid">{related.map(s=><a href={`/${s.slug}/`} key={s.slug}><span>{s.n}</span><b>{s.title}</b><small>{s.desc}</small><em>Ver detalles <ArrowUpRight size={13}/></em></a>)}</div></div></section>
      <section className="detail-contact"><div className="container detail-contact-inner"><div><h2>¿Querés consultar por {service.title}?</h2><p>Contanos qué le pasó a tu vehículo. Te orientamos y coordinamos una revisión.</p></div><a className="btn btn-yellow" href={wa(`Hola, quiero más información sobre ${service.title}.`)} target={BUSINESS.whatsapp?'_blank':undefined} rel={BUSINESS.whatsapp?'noreferrer':undefined}><WhatsAppIcon size={17}/> Consultar por WhatsApp</a></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-main"><div><a className="logo" href="/"><span className="logo-mark">✳</span><span>{BUSINESS.name}<b>{BUSINESS.suffix}</b></span></a><p>Carrocería, PDR y estética automotriz.<br/>Atención directa en el taller.</p></div><div><h4>Explorar</h4><a href="/#servicios">Servicios</a><a href="/#trabajos">Trabajos</a><a href="/#contacto">Contacto</a></div><div><h4>Contacto</h4>{BUSINESS.phoneDisplay&&<a href={wa()}>{BUSINESS.phoneDisplay}</a>}{BUSINESS.address&&<span>{BUSINESS.address}</span>}{BUSINESS.hours&&<span>{BUSINESS.hours}</span>}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {BUSINESS.name} {BUSINESS.suffix}. Todos los derechos reservados.</span><a href="/">Volver al inicio</a></div></div></footer>
    <a className="float-wa" href={wa()} target={BUSINESS.whatsapp?'_blank':undefined} rel={BUSINESS.whatsapp?'noreferrer':undefined} aria-label="Contactar por WhatsApp"><WhatsAppIcon/></a>
  </>;
}

export default function App(){
  const [lightbox,setLightbox]=useState(null);
  const [formStatus,setFormStatus]=useState('');
  const [form,setForm]=useState({name:'',phone:'',service:'Sacabollos sin pintar',message:''});

  useEffect(()=>{
    const nodes=Array.from(new Set(document.querySelectorAll('[data-reveal],.section-head,.detail-columns > article,.detail-note,.detail-photo,.detail-video-grid > article,.detail-contact-inner > *')));
    if(!nodes.length)return;
    const showAll=()=>{nodes.forEach(n=>{n.classList.remove('reveal-pending');n.classList.add('is-visible')});document.documentElement.classList.remove('reveal-ready')};
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){showAll();return}
    nodes.forEach(n=>{n.classList.remove('reveal-pending','is-visible');if(n.getBoundingClientRect().top>window.innerHeight*.88)n.classList.add('reveal-pending');else n.classList.add('is-visible')});
    let observer;
    try{
      observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add('is-visible');entry.target.classList.remove('reveal-pending');observer.unobserve(entry.target)}),{threshold:.02,rootMargin:'0px 0px 100px 0px'});
      nodes.filter(n=>n.classList.contains('reveal-pending')).forEach(n=>observer.observe(n));
    }catch(error){showAll();return}
    document.documentElement.classList.add('reveal-ready');
    let raf=0;
    const fallback=()=>nodes.forEach(n=>{if(!n.classList.contains('reveal-pending'))return;const r=n.getBoundingClientRect();if(r.top<window.innerHeight*.94&&r.bottom>0){n.classList.add('is-visible');n.classList.remove('reveal-pending');observer.unobserve(n)}});
    const onScroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{fallback();raf=0})};
    window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
    return ()=>{observer.disconnect();window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)cancelAnimationFrame(raf);document.documentElement.classList.remove('reveal-ready');nodes.forEach(n=>{n.classList.remove('reveal-pending');n.classList.add('is-visible')})};
  },[]);

  useEffect(()=>{
    if(!lightbox)return;
    const onKey=e=>{if(e.key==='Escape')setLightbox(null)};
    const old=document.body.style.overflow;document.body.style.overflow='hidden';window.addEventListener('keydown',onKey);
    return ()=>{document.body.style.overflow=old;window.removeEventListener('keydown',onKey)};
  },[lightbox]);

  const slug=window.location.pathname.split('/').filter(Boolean)[0]||'';
  const selectedService=services.find(service=>service.slug===slug);
  if(selectedService)return <ServiceDetailPage service={selectedService}/>;
  const nav=[['Inicio','#inicio'],['Servicios','#servicios'],['Trabajos','#trabajos'],['Nosotros','#nosotros'],['Contacto','#contacto']];
  const sendForm=e=>{
    e.preventDefault();
    const message=`Hola, soy ${form.name}. Mi teléfono es ${form.phone}. Servicio: ${form.service}. Detalle: ${form.message||'Quiero consultar un presupuesto.'}`;
    if(!BUSINESS.whatsapp){setFormStatus('Para activar el envío, completá el número real de WhatsApp en BUSINESS.whatsapp dentro de src/App.jsx.');return}
    window.open(wa(message),'_blank','noopener,noreferrer');setFormStatus('Se abrió WhatsApp con tu consulta preparada.');
  };

  return <>
    <SiteHeader/>
    <main className="home-redesign">
      <section className="hero redesign-hero" id="inicio">
        <div className="hero-bg"/><div className="hero-shade"/>
        <div className="particle-field" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i}/>)}</div>
        <div className="redesign-hero-inner container">
          <div className="hero-kicker"><span/> REPARACIÓN DE ABOLLADURAS · TÉCNICA PDR</div>
          <div className="hero-copy" data-reveal>
            <h1>SACABOLLOS<br/><em>SIN PINTAR</em></h1>
            <p>Recuperamos la forma de tu vehículo conservando su pintura original, cuando el daño lo permite.</p>
            <div className="hero-actions"><a className="btn btn-yellow hero-cta" href={wa('Hola, quiero enviar fotos para evaluar una reparación PDR.')} target={BUSINESS.whatsapp?'_blank':undefined} rel={BUSINESS.whatsapp?'noreferrer':undefined}>CONSULTAR POR WHATSAPP <ArrowUpRight size={17}/></a></div>
          </div>
          <div className="hero-bottomline"><span>PRECISIÓN EN CADA PANEL</span><a href="#servicios">DESCUBRÍ LOS SERVICIOS <ArrowUpRight size={14}/></a><span className="hero-counter">01 <i/> 07</span></div>
        </div>
      </section>

      <section className="section redesign-services" id="servicios">
        <div className="container">
          <div className="section-intro light-intro" data-reveal><span className="eyebrow">QUÉ HACEMOS</span><h2>SOLUCIONES PARA<br/><em>CUIDAR TU AUTO.</em></h2><p>Tres caminos de reparación, elegidos según el tipo de daño y el estado de la pintura.</p></div>
          <div className="redesign-service-grid">
            {services.map(service=><article className="redesign-service-card" key={service.slug} data-reveal>
              <a className="service-image-link" href={`/${service.slug}/`} aria-label={`Ver detalles de ${service.title}`}>
                <img src={servicePhotos[service.slug]} alt={`Imagen de referencia de ${service.title.toLowerCase()}`} loading="lazy" decoding="async"/>
                <span className="service-number">{service.n}</span><span className="service-photo-note">IMAGEN DE REFERENCIA</span><span className="service-image-arrow"><ArrowUpRight size={20}/></span>
              </a>
              <div className="redesign-service-copy"><h3>{service.title}</h3><p>{service.desc}</p><a href={`/${service.slug}/`} className="text-link">VER DETALLES <ArrowUpRight size={15}/></a></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section redesign-work" id="trabajos">
        <div className="container">
          <div className="work-heading" data-reveal><div className="section-intro dark-intro"><span className="eyebrow">DETALLE Y RESULTADO</span><h2>LOS RESULTADOS HABLAN<br/><em>POR SÍ SOLOS.</em></h2></div><p>Cada reparación es diferente. Cada resultado demuestra el cuidado puesto en el trabajo.</p></div>
          <div className="work-editorial-grid">
            <article className="work-before-after" data-reveal><div className="work-media-label"><span>01 / COMPARACIÓN</span><b>ANTES <i/> DESPUÉS</b></div><BeforeAfter onZoom={(src,alt)=>setLightbox({src,alt})}/><div className="work-caption"><h3>Recuperación de superficie</h3><span>Ejemplo de reparación · Deslizá para comparar</span></div></article>
            <div className="work-side-stack">
              <button className="work-image-card work-image-tall" type="button" onClick={()=>setLightbox({src:'/servicios/pulido-y-lustrado.webp',alt:'Referencia visual de terminación automotriz'})} data-reveal><img src="/servicios/pulido-y-lustrado.webp" alt="Referencia visual de terminación automotriz" loading="lazy" decoding="async"/><span className="work-image-overlay"><small>REFERENCIA VISUAL</small><b>Terminación y superficie</b><ZoomIn size={18}/></span></button>
              <button className="work-image-card work-image-wide" type="button" onClick={()=>setLightbox({src:'/servicios/restauracion.webp',alt:'Referencia visual de trabajo de carrocería'})} data-reveal><img src="/servicios/restauracion.webp" alt="Referencia visual de trabajo de carrocería" loading="lazy" decoding="async"/><span className="work-image-overlay"><small>REFERENCIA VISUAL</small><b>Trabajo de carrocería</b><ZoomIn size={18}/></span></button>
            </div>
          </div>
          <p className="work-disclaimer">La comparación corresponde a un ejemplo de reparación disponible en el proyecto. Las otras fotografías son referencias visuales, no se presentan como trabajos reales del taller.</p>
        </div>
      </section>

      <section className="section redesign-process" id="proceso">
        <div className="container process-editorial">
          <div className="process-editorial-copy">
            <div className="section-intro dark-intro" data-reveal><span className="eyebrow">MÉTODO DE TRABAJO</span><h2>PRECISIÓN EN<br/><em>CADA ETAPA.</em></h2><p>Un proceso ordenado para elegir la técnica adecuada y cuidar cada panel.</p></div>
            <div className="process-timeline">
              {[[<ScanSearch/>,'01','Evaluación del daño','Analizamos la profundidad, ubicación y estado de la pintura.'],[<Wrench/>,'02','Reparación precisa','Aplicamos la técnica adecuada utilizando herramientas profesionales.'],[<ClipboardCheck/>,'03','Control final','Verificamos la superficie y el resultado antes de entregar el vehículo.']].map(([icon,n,title,copy])=><article className="process-step" key={n} data-reveal><span className="process-step-icon">{icon}</span><span className="process-step-number">{n}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
            </div>
          </div>
          <figure className="process-editorial-image" data-reveal><img src="/servicios/sacabollos-sin-pintar.webp" alt="Técnico trabajando una abolladura con luz de inspección" loading="lazy" decoding="async"/><figcaption><span>TRABAJO DE PRECISIÓN</span><b>La luz revela cada detalle.</b></figcaption></figure>
        </div>
      </section>

      <section className="section redesign-trust" id="nosotros">
        <div className="container trust-editorial">
          <figure className="trust-image" data-reveal><img src="/servicios/detailing.webp" alt="Cuidado y revisión de un vehículo en el taller" loading="lazy" decoding="async"/><span className="trust-image-stamp">TALLER<br/>PDR</span></figure>
          <div className="trust-copy" data-reveal><span className="eyebrow">EL CRITERIO DETRÁS DEL TRABAJO</span><h2>TU VEHÍCULO<br/>EN MANOS<br/><em>PROFESIONALES.</em></h2><p className="trust-lead">La reparación empieza por entender el daño. Te explicamos las alternativas antes de avanzar.</p>
            <div className="trust-list"><div><ShieldCheck/><span>Diagnóstico personalizado</span></div><div><MessageCircle/><span>Atención directa</span></div><div><Wrench/><span>Herramientas especializadas</span></div><div><CarFront/><span>Cuidado de la pintura original cuando el PDR es viable</span></div><div><ClipboardCheck/><span>Seguimiento del trabajo</span></div><div><Check/><span>Control de calidad</span></div></div>
            <a className="text-link trust-link" href="#contacto">HABLAR CON EL TALLER <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>

      <section className="section redesign-reviews" id="opiniones">
        <div className="container">
          <div className="reviews-heading" data-reveal><div className="section-intro dark-intro"><span className="eyebrow">OPINIONES</span><h2>LA CONFIANZA SE CONSTRUYE<br/><em>CON RESULTADOS.</em></h2></div><p>La experiencia de cada cliente merece mostrarse con transparencia.</p></div>
          <div className="reviews-empty" data-reveal><span className="reviews-quote-mark"><Quote size={30}/></span><div><h3>Un espacio para opiniones reales.</h3><p>Esta sección está preparada para incorporar reseñas verificadas de clientes. No se muestran testimonios ni valoraciones hasta contar con contenido real.</p></div><span className="reviews-empty-note">RESEÑAS VERIFICADAS · PRÓXIMAMENTE</span></div>
        </div>
      </section>

      <section className="section redesign-contact" id="contacto">
        <div className="container contact-editorial">
          <div className="contact-editorial-copy" data-reveal><span className="eyebrow">PRÓXIMO PASO</span><h2>¿TU AUTO NECESITA<br/><em>UNA REPARACIÓN?</em></h2><p>Contanos qué le pasó a tu vehículo y evaluemos la mejor solución.</p>
            <a className="btn btn-yellow contact-main-cta" href={wa('Hola, quiero consultar por una reparación para mi vehículo.')} target={BUSINESS.whatsapp?'_blank':undefined} rel={BUSINESS.whatsapp?'noreferrer':undefined}><WhatsAppIcon size={19}/> CONSULTAR POR WHATSAPP <ArrowUpRight size={17}/></a>
            <div className="contact-data-list">
              {BUSINESS.phoneDisplay&&<div><Phone/><span><small>Teléfono</small><b>{BUSINESS.phoneDisplay}</b></span></div>}
              {BUSINESS.address&&<div><MapPin/><span><small>Dirección</small><b>{BUSINESS.address}</b></span></div>}{BUSINESS.maps&&<div><MapPin/><span><small>Ubicación</small><a href={BUSINESS.maps} target='_blank' rel='noreferrer'>Cómo llegar</a></span></div>}
              {BUSINESS.hours&&<div><Clock3/><span><small>Horarios</small><b>{BUSINESS.hours}</b></span></div>}
              {!BUSINESS.phoneDisplay&&!BUSINESS.address&&!BUSINESS.hours&&<p className="data-pending">Los datos de contacto se completan en la configuración del taller antes de publicar.</p>}
            </div>
          </div>
          <form className="quote-form redesign-quote-form" onSubmit={sendForm} data-reveal>
            <div className="form-title"><span>CONSULTA DIRECTA</span><b>Contanos sobre tu vehículo.</b></div>
            <div className="form-row"><label>Nombre<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Tu nombre"/></label><label>Teléfono<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Tu teléfono"/></label></div>
            <label>Servicio que necesitás<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>{services.map(service=><option key={service.n}>{service.title}</option>)}</select></label>
            <label>Contanos qué pasó<textarea rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Marca, modelo y tipo de daño..."/></label>
            <button className="btn btn-green" type="submit"><WhatsAppIcon size={17}/> PREPARAR CONSULTA <ArrowUpRight size={16}/></button>
            {formStatus&&<p className="form-status" role="status">{formStatus}</p>}<p className="form-note">Al enviar, se abrirá WhatsApp con tu consulta lista para revisar.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer redesign-footer"><div className="container"><div className="footer-main">
      <div className="footer-brand"><Logo/><p>Reparación especializada de abolladuras sin pintura y soluciones de carrocería según cada daño.</p>{BUSINESS.instagram&&<a className="social" href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>}</div>
      <div><h4>EXPLORAR</h4>{nav.map(([label,href])=><a href={href} key={href}>{label}</a>)}</div>
      <div><h4>SERVICIOS</h4>{services.map(service=><a href={`/${service.slug}/`} key={service.slug}>{service.title}</a>)}</div>
      <div><h4>CONTACTO</h4>{BUSINESS.phoneDisplay?<a href={wa()}>{BUSINESS.phoneDisplay}</a>:<span>Contacto a configurar</span>}{BUSINESS.address&&<span>{BUSINESS.address}</span>}{BUSINESS.hours&&<span>{BUSINESS.hours}</span>}{BUSINESS.maps&&<a href={BUSINESS.maps} target="_blank" rel="noreferrer">Ver ubicación</a>}</div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {BUSINESS.name} {BUSINESS.suffix}. Todos los derechos reservados.</span><a href="#inicio">VOLVER ARRIBA ↑</a></div></div></footer>
    <a className="float-wa" href={wa()} target={BUSINESS.whatsapp?'_blank':undefined} rel={BUSINESS.whatsapp?'noreferrer':undefined} aria-label="Consultar por WhatsApp"><WhatsAppIcon/></a>
    {lightbox&&<div className="work-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.alt} onClick={()=>setLightbox(null)}><button type="button" className="lightbox-close" aria-label="Cerrar imagen" onClick={()=>setLightbox(null)}><X size={24}/></button><img src={lightbox.src} alt={lightbox.alt} onClick={e=>e.stopPropagation()}/><span>{lightbox.alt}</span></div>}
  </>;
}
