import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Check, Phone, MapPin, Clock3, ShieldCheck, Wrench, CarFront, Award, Zap, Star, CircleHelp, Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';

const BUSINESS = {
  name: 'SACABOLLOS FP',
  city: 'ÁREA DE PROMOCIÓN EL TRIÁNGULO',
  phoneDisplay: '11 6609-7780',
  whatsapp: '5491166097780',
  address: 'Riobamba 5243, B1616 Área de Promoción El Triángulo, Provincia de Buenos Aires, Argentina',
  maps: 'https://www.google.com/maps/place/Sacabollos+FP/@-34.466447,-58.6882302,17z/data=!3m1!4b1!4m6!3m5!1s0x95bca300238b0915:0x5b58b3f88f764f58!8m2!3d-34.466447!4d-58.6882302!16s%2Fg%2F11vqtbmhsx?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
};
const wa = (message = 'Hola, quiero solicitar un presupuesto para mi vehículo.') => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

const videos = [
  { title: 'Trabajo de sacabollos sin pintar', tag: 'TÉCNICA PDR', src: 'https://ik.imagekit.io/q3lnkbl68/1207(1).mp4' },
  { title: 'Trabajo de sacabollos sin pintar', tag: 'TÉCNICA PDR', src: 'https://ik.imagekit.io/q3lnkbl68/1207(3).mp4' },
  { title: 'Trabajo de sacabollos sin pintar', tag: 'TÉCNICA PDR', src: 'https://ik.imagekit.io/q3lnkbl68/1207.mp4' },
  { title: 'Trabajo de sacabollos sin pintar', tag: 'TÉCNICA PDR', src: 'https://ik.imagekit.io/q3lnkbl68/1207(2).mp4' },
];

// La sección muestra los cuatro videos alojados en ImageKit.
const workItems = videos.map(video => ({ ...video, kind: 'video' }));

const services = [
  { n: '01', icon: <Wrench />, title: 'SACABOLLOS SIN PINTAR', desc: 'Eliminamos bollos y abolladuras conservando la pintura original cuando el daño lo permite.', detail: 'Técnica PDR de precisión', slug: 'sacabollos-sin-pintar', photo: '/servicios/sacabollos-pdr.webp' },
  { n: '02', icon: <CarFront />, title: 'GOLPES DE ESTACIONAMIENTO', desc: 'Reparamos marcas y bollos cotidianos en puertas, laterales, guardabarros y paneles.', detail: 'Sin repintar la pieza', slug: 'golpes-de-estacionamiento', photo: '/servicios/golpes-estacionamiento.webp' },
  { n: '03', icon: <Zap />, title: 'DAÑOS POR GRANIZO', desc: 'Evaluamos los paneles afectados y recuperamos la superficie con técnica PDR.', detail: 'Revisión panel por panel', slug: 'danos-por-granizo', photo: '/servicios/danos-granizo.webp' },
];

const reviews = [
  { name: 'Alejandro Corbalan', age: 'Hace 6 meses', text: 'Un crack total como labura. No pensé q lo podía dejar tan bien.' },
  { name: 'Juankalfa Cooper05', age: 'Hace 6 meses', text: 'Laburo súper prolijo, rápido y con una atención de primera.' },
  { name: 'Maximiliano Cucchetti', age: 'Hace 8 meses', text: 'Excelente atención y trabajo, cumpliendo los tiempos prometidos.' },
  { name: 'gabriel levy', age: 'Hace 8 meses', text: 'El trato, el tiempo de entrega y los precios todo excelente.' },
  { name: 'Hugo Aguilar', age: 'Hace 10 meses', text: 'Excelente trabajo y atención, grandes personas!' },
  { name: 'Cristian Peralta', age: 'Hace 11 meses', text: 'Me atendieron muy bien y me derivaron a otro chapista muy bueno.' },
  { name: 'Matias Lopez', age: 'Hace un año', text: 'Unos genios en lo que hacen !!!! Me saco el sombrero !!' },
  { name: 'ASTRAL ASENCION', age: 'Hace un año', text: 'Excelente servicio!! Viaje 1000km con mi auto y me repararon de diez gracias' },
  { name: 'Ivan Viganó', age: 'Hace un año', text: 'Muy buena atención y muy profesional el trabajo que hizo Alan.' },
  { name: 'Stefanel Pugliese', age: 'Hace un año', text: 'Execelente calidad de trabajo. Mucha dedicación y empeño. Más que satisfecho' },
  { name: 'Martín Jofré', age: 'Hace un año', text: 'Alan me re salvó el auto, recién salido de la agencia. Súper recomendable!' },
  { name: 'Martin Pablo Tonelli', age: 'Hace un año', text: 'Excelente trabajo, muy rápido, súper garantizado!!!!' },
  { name: 'Cristian Lourenço', age: 'Hace un año', text: 'Lleve a mi Partner por un bollo en el portón izquierdo. ¡Quedó como nuevo!' },
  { name: 'Claudio Riancho', age: 'Hace un año', text: 'Hizo el laburo en el tiempo que me dijo. Quedó espectacular. 10/10.' },
  { name: 'Diego Gutiérrez', age: 'Hace un año', text: 'Trabajos artesanales excelentes. Precios accesibles y entregan en tiempo convenido.' },
  { name: 'Ernesto Rehmann', age: 'Hace un año', text: 'Tremendo trabajo alan es el uno' },
  { name: 'Miguel Tcholakian', age: 'Hace un año', text: 'El trabajo quedó perfecto, no se nota que fue reparado.' },
];

const faqs = [
  ['¿Qué es la técnica PDR?', 'Es una técnica para recuperar la forma original de la chapa trabajando sobre el panel, sin necesidad de repintar cuando el daño y el estado de la pintura lo permiten.'],
  ['¿Todos los bollos se pueden reparar sin pintar?', 'No. Depende del tamaño, profundidad, ubicación del daño y estado de la pintura. Revisamos cada caso antes de confirmar si es viable.'],
  ['¿Reparan daños por granizo?', 'Sí. Evaluamos capot, techo, baúl y laterales para determinar qué bollos pueden resolverse mediante PDR.'],
  ['¿Cómo puedo pedir un presupuesto?', 'Envianos fotos claras del daño por WhatsApp, junto con la marca y el modelo del vehículo. Te orientamos sobre los próximos pasos.'],
  ['¿Cuánto demora una reparación?', 'El tiempo depende de la cantidad y complejidad de los bollos. Después de revisar el vehículo te indicamos un plazo estimado.'],
];

function WhatsAppIcon({ size = 24, ...props }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.224-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.58-.487-.501-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.298-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.032-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26C2.168 6.343 6.61 1.9 12.054 1.9c2.637 0 5.116 1.029 6.98 2.895a9.82 9.82 0 0 1 2.891 6.986c-.002 5.449-4.44 9.892-9.875 9.892M20.52 3.48A11.82 11.82 0 0 0 12.05 0C5.5 0 .17 5.33.167 11.882c0 2.095.547 4.14 1.588 5.945L.068 24l6.335-1.662a11.9 11.9 0 0 0 5.642 1.437h.005c6.549 0 11.879-5.33 11.882-11.883A11.82 11.82 0 0 0 20.52 3.48" /></svg>;
}
function formatVideoTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function VideoPlayer({ video }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    let observer;
    let warmup;
    const start = () => {
      element.muted = true;
      if (!element.getAttribute("src")) { element.src = video.src; element.load(); }
      const playPromise = element.play();
      if (playPromise?.catch) playPromise.catch(() => {});
    };
    const stop = () => element.pause();

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) start();
          else stop();
        });
      }, { threshold: [0, 0.35, 0.7], rootMargin: '120px 0px' });
      observer.observe(element);
      warmup = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          element.preload = 'auto';
          if (!element.getAttribute('src')) { element.src = video.src; element.load(); }
          warmup.disconnect();
        }
      }, { rootMargin: '350px 0px', threshold: 0 });
      warmup.observe(element);
    } else {
      start();
    }
    return () => {
      observer?.disconnect();
      warmup?.disconnect();
      stop();
      element.removeAttribute('src');
      element.load();
    };
  }, [video.src]);

  return <video
    ref={videoRef}
    className="clean-inline-video"
    muted
    loop
    playsInline
    preload="none"
    controls={false}
    disablePictureInPicture
    aria-label={video.title}
  />;
}

function Logo() { return <a className="logo" href="/" aria-label="Sacabollos FP - inicio"><img src="/logo-fp.webp" alt="Logo de Sacabollos FP, especialistas en sacabollos sin pintar" width="1130" height="855" fetchPriority="high" decoding="async" /></a>; }
function SectionHead({ eyebrow, title, copy, center = false }) { return <div className={`section-head ${center ? 'center' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><i className="yellow-line" />{copy && <p>{copy}</p>}</div>; }

const serviceDetails = {
  'sacabollos-sin-pintar': {
    lead: 'Recuperamos la forma original de la carrocería y conservamos la pintura de fábrica cuando el daño lo permite.',
    introTitle: 'CÓMO SACAMOS BOLLOS SIN PINTAR',
    intro: 'La técnica PDR permite corregir abolladuras trabajando sobre la parte interna del panel, sin repintar. Es una alternativa para bollos y marcas puntuales cuando la pintura no está saltada ni quebrada.',
    good: ['Bollos pequeños y medianos con pintura sana.', 'Marcas de estacionamiento y golpes leves.', 'Daños donde se puede acceder a la parte posterior del panel.'],
    bad: ['Pintura saltada, cuarteada o con óxido.', 'Pliegues muy marcados o bordes comprometidos.', 'Daños que necesitan una evaluación técnica más profunda.'],
    steps: [['REVISIÓN', 'Evaluamos tamaño, profundidad, ubicación y estado de la pintura.'], ['ACCESO', 'Definimos cómo acceder al panel sin dañar componentes.'], ['REPARACIÓN', 'Trabajamos la chapa de forma gradual y controlada.'], ['CONTROL', 'Revisamos reflejos y terminación antes de entregar.']],
    faq: [['¿Siempre se puede reparar sin pintar?', 'No. Depende del daño y del estado de la pintura. Primero revisamos el vehículo o las fotos.'], ['¿Se nota la reparación?', 'Cuando el daño es apto y el trabajo se realiza correctamente, se conserva la pintura original.'], ['¿Qué tengo que enviar para cotizar?', 'Fotos generales y de cerca, además de marca y modelo del vehículo.']]
  },
  'golpes-de-estacionamiento': {
    lead: 'Solucionamos bollos y marcas habituales de puertas, laterales y guardabarros mediante PDR, cuando el daño es apto.',
    introTitle: 'REPARACIÓN DE GOLPES DE ESTACIONAMIENTO',
    intro: 'Los toques de puertas y los pequeños golpes de estacionamiento pueden dejar abolladuras que afectan la estética del auto. Evaluamos la forma del bollo, el acceso al panel y el estado de la pintura para determinar si puede repararse sin repintar.',
    good: ['Bollos de puertas y laterales.', 'Marcas de estacionamiento con pintura sana.', 'Abolladuras sin pliegues extremos ni bordes comprometidos.'],
    bad: ['Pintura saltada o quebrada.', 'Golpes con deformaciones muy profundas.', 'Daños cuya ubicación impide trabajar el panel correctamente.'],
    steps: [['FOTOS', 'Nos enviás imágenes generales y de cerca del bollo.'], ['EVALUACIÓN', 'Analizamos ubicación, profundidad y estado de la pintura.'], ['PDR', 'Aplicamos la técnica adecuada si el daño es apto.'], ['ENTREGA', 'Controlamos la superficie y revisamos el resultado.']],
    faq: [['¿Pueden reparar bollos de puertas?', 'Sí, siempre que el daño y el estado de la pintura permitan aplicar PDR.'], ['¿Tengo que llevar el auto?', 'Las fotos sirven para una orientación inicial; la confirmación se realiza al revisar el vehículo.'], ['¿Se conserva la pintura?', 'Sí. La técnica PDR busca recuperar la forma sin repintar, cuando el daño lo permite.']]
  },
  'danos-por-granizo': {
    lead: 'Evaluamos los paneles afectados por granizo y recuperamos la superficie mediante técnica PDR cuando es viable.',
    introTitle: 'REPARACIÓN DE DAÑOS POR GRANIZO',
    intro: 'La reparación de granizo requiere revisar capot, techo, baúl y laterales. Según la profundidad, cantidad y ubicación de los bollos, se determina qué sectores pueden recuperarse sin repintar.',
    good: ['Bollos distribuidos en capot, techo, baúl o laterales.', 'Pintura original en buen estado.', 'Paneles que permiten el acceso necesario para PDR.'],
    bad: ['Pintura saltada o cuarteada.', 'Impactos muy profundos o sobre bordes y nervaduras.', 'Daños que no admiten la técnica PDR.'],
    steps: [['INSPECCIÓN', 'Revisamos el vehículo y registramos los sectores afectados.'], ['EVALUACIÓN', 'Definimos qué paneles pueden repararse sin repintar.'], ['TRABAJO', 'Avanzamos panel por panel con técnica PDR.'], ['ENTREGA', 'Controlamos la superficie y repasamos el resultado.']],
    faq: [['¿Se puede reparar todo el auto sin pintar?', 'Depende de la intensidad del granizo y del estado de cada panel.'], ['¿Puedo mandar fotos primero?', 'Sí. Las fotos sirven para una orientación inicial, aunque no reemplazan la revisión.'], ['¿Revisan todos los paneles?', 'Sí. Evaluamos los sectores afectados para definir el alcance del trabajo.']]
  }
};

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [['Servicios', '/#servicios'], ['Trabajos', '/#trabajos'], ['Reseñas', '/#resenas'], ['Preguntas', '/#faq'], ['Ubicación', '/#ubicacion'], ['Contacto', '/#contacto']];
  return <header className="topbar"><div className="nav-wrap"><Logo /><nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}</nav><a className="nav-cta" href={wa()} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> CONSULTAR</a><button className="menu-toggle" aria-label="Abrir menú" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>;
}

function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const before = 'https://silrich.com.ar/__l5e/assets-v1/261cf830-f2ba-4aee-aa0a-cefe7508da0d/ba-1-antes.png';
  const after = 'https://silrich.com.ar/__l5e/assets-v1/39f506a7-b42d-4532-9371-846be19a9c12/ba-1-despues.png';
  return <figure className="ba-figure"><div className="ba-slider" style={{ '--position': `${position}%` }}><img className="ba-after" src={after} alt="Después de reparar la abolladura" loading="lazy" decoding="async" draggable={false} /><img className="ba-before" src={before} alt="Antes de reparar la abolladura" loading="lazy" decoding="async" draggable={false} /><span className="ba-label ba-left">ANTES</span><span className="ba-label ba-right">DESPUÉS</span><div className="ba-divider" aria-hidden="true"><span className="ba-handle">↔</span></div><input className="ba-range" type="range" min="0" max="100" step="1" value={position} onChange={e => setPosition(Number(e.target.value))} aria-label="Comparar antes y después de la reparación" /></div><figcaption>Deslizá para comparar el antes y el después · Ejemplo de reparación</figcaption></figure>;
}

function ReviewSection() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? reviews : reviews.slice(0, 6);
  return <section className="section reviews" id="resenas"><div className="container"><div className="reviews-heading"><SectionHead eyebrow="RESEÑAS DE GOOGLE" title="LA CONFIANZA DE NUESTROS CLIENTES" copy="Opiniones compartidas por personas que confiaron en Sacabollos FP." /><div className="reviews-proof"><div className="google-mark">G</div><div><b>Reseñas de clientes</b><span>Experiencias y trabajos reales</span><div className="stars" aria-label="5 de 5 estrellas">★★★★★</div></div></div></div><div className={`review-grid ${expanded ? "expanded" : ""}`}>{visible.map((review, i) => <article className="review-card" key={`${review.name}-${i}`}><div className="review-top"><span className="review-avatar">{review.name.trim().charAt(0).toUpperCase()}</span><div className="review-meta"><b>{review.name}</b><small>{review.age}</small><span className="stars" aria-label="5 de 5 estrellas">★★★★★</span></div><span className="google-g">G</span></div><p>“{review.text}”</p></article>)}</div><button className="reviews-more" onClick={() => setExpanded(!expanded)}>{expanded ? 'VER MENOS RESEÑAS' : 'VER MÁS RESEÑAS (152)'} <ArrowUpRight size={15} /></button></div></section>;
}

function ServiceDetailPage({ service }) {
  const d = serviceDetails[service.slug];
  const related = services;
  const matchingVideos = videos;
  const detailVideoTrack = useRef(null);
  const moveDetailVideos = direction => {
    if (detailVideoTrack.current) {
      const card = detailVideoTrack.current.querySelector('.video-card');
      const step = card ? card.getBoundingClientRect().width + 4 : 300;
      detailVideoTrack.current.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };
  const [faqOpen, setFaqOpen] = useState(0);
  return <><SiteHeader /><main className="service-detail-page"><section className="detail-hero"><div className="detail-hero-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(3,13,25,.95),rgba(3,13,25,.72) 55%,rgba(3,13,25,.4)),url("${service.photo}")` }} /><div className="container detail-hero-inner"><span className="eyebrow">SERVICIOS · TÉCNICA PDR</span><h1>{service.title}</h1><p>{d.lead}</p><div className="hero-actions"><a className="btn btn-yellow" href={wa(`Hola, quiero pedir presupuesto por ${service.title}.`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> PEDIR PRESUPUESTO</a><a className="btn btn-outline" href="/#servicios">VER SERVICIOS <ArrowUpRight size={15} /></a></div></div></section><section className="section detail-intro"><div className="container detail-intro-grid">{service.slug === 'sacabollos-sin-pintar' ? <BeforeAfter /> : <figure className="detail-photo service-photo"><img src={service.photo} alt={`${service.title}: reparación de abolladuras con técnica PDR en Sacabollos FP`} width="1200" height="650" loading="lazy" decoding="async" /><figcaption>TRABAJO DE SACABOLLOS PDR</figcaption></figure>}<div><SectionHead eyebrow="EL SERVICIO" title={d.introTitle} /><p>{d.intro}</p><p>La recomendación depende del estado real del vehículo. Revisamos cada caso y te explicamos qué conviene hacer antes de comenzar.</p></div></div></section><section className="section detail-compare"><div className="container"><SectionHead eyebrow="EVALUACIÓN TÉCNICA" title="CUÁNDO SE PUEDE APLICAR PDR" copy="Cada vehículo se evalúa de manera particular. Estos son algunos de los puntos que tenemos en cuenta." center /><div className="detail-columns"><article><h3><Check /> CUÁNDO ES UNA BUENA OPCIÓN</h3><ul>{d.good.map(x => <li key={x}>{x}</li>)}</ul></article><article><h3><CircleHelp /> QUÉ HAY QUE REVISAR</h3><ul>{d.bad.map(x => <li key={x}>{x}</li>)}</ul></article></div><div className="detail-note"><b>¿NO SABÉS SI TU AUTO ES APTO PARA PDR?</b><span>Mandanos fotos y te orientamos sobre el próximo paso.</span><a href={wa(`Hola, quisiera consultar por ${service.title}.`)} target="_blank" rel="noreferrer">CONSULTAR POR WHATSAPP <ArrowUpRight size={14} /></a></div></div></section><section className="section detail-process"><div className="container"><SectionHead eyebrow="PASO A PASO" title="CÓMO TRABAJAMOS" center /><div className="steps">{d.steps.map((s, i) => <div className="step" key={s[0]}><b>0{i + 1}</b><div><h3>{s[0]}</h3><p>{s[1]}</p></div></div>)}</div></div></section><section className="section detail-videos"><div className="container"><div className="works-top"><SectionHead eyebrow="EN EL TALLER" title="SACABOLLOS EN ACCIÓN" copy="Cuatro videos de trabajos reales realizados en el taller." /><div className="slider-arrows"><button aria-label="Video anterior" onClick={() => moveDetailVideos(-1)}><ChevronLeft /></button><button aria-label="Video siguiente" onClick={() => moveDetailVideos(1)}><ChevronRight /></button></div></div><div className="video-carousel" ref={detailVideoTrack}><div className="video-track">{matchingVideos.map((v, i) => <article className="video-card" key={v.src}><div className="video-frame"><VideoPlayer video={v} /></div><div className="video-caption"><span className="video-caption-label"><i /> TÉCNICA PDR</span><a className="video-more" href="/#trabajos">VER TRABAJOS <ArrowRight size={13} /></a></div></article>)}</div></div></div></section><section className="section detail-faq"><div className="container faq-layout"><SectionHead eyebrow="PREGUNTAS FRECUENTES" title="PREGUNTAS SOBRE PDR" /><div className="faq-list">{d.faq.map(([q, a], i) => <div className={`faq-item ${faqOpen === i ? 'active' : ''}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}><span>{q}</span><b>{faqOpen === i ? '−' : '+'}</b></button>{faqOpen === i && <p>{a}</p>}</div>)}</div></div></section><section className="section detail-related"><div className="container"><SectionHead eyebrow="SEGUÍ EXPLORANDO" title="OTROS TRABAJOS PDR" /><div className="detail-related-grid">{related.map((s, i) => <a href={`/${s.slug}/`} key={s.slug}><span>{i + 1}</span><b>{s.title}</b><small>{s.desc}</small><em>MÁS INFORMACIÓN <ArrowUpRight size={13} /></em></a>)}</div></div></section><section className="detail-contact"><div className="container detail-contact-inner"><div><span className="eyebrow">HABLEMOS DE TU AUTO</span><h2>¿QUERÉS CONSULTAR POR TU AUTO?</h2><p>Contanos qué le pasó. Te orientamos y coordinamos una revisión.</p></div><a className="btn btn-yellow" href={wa(`Hola, quiero consultar por ${service.title}.`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={17} /> CONSULTAR POR WHATSAPP</a></div></section></main><footer className="footer"><div className="container"><div className="footer-main"><div><Logo /><p>Especialistas en sacabollos PDR.<br />Recuperamos la forma sin repintar.</p></div><div><h4>EXPLORAR</h4><a href="/#servicios">Servicios</a><a href="/#trabajos">Trabajos</a><a href="/#resenas">Reseñas</a><a href="/#contacto">Contacto</a></div><div><h4>CONTACTO</h4><a href={wa()} target="_blank" rel="noreferrer">WhatsApp: {BUSINESS.phoneDisplay}</a><span>{BUSINESS.address}</span><a href={BUSINESS.maps} target="_blank" rel="noreferrer">Ver ubicación</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.</span><a href="/">VOLVER AL INICIO</a></div></div></footer><a className="float-wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><WhatsAppIcon /></a></>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const videoTrack = useRef(null);
  const [form, setForm] = useState({ name: '', phone: '', service: 'Sacabollos sin pintar', message: '' });
  const nav = [['Servicios', '#servicios'], ['Trabajos', '#trabajos'], ['Reseñas', '#resenas'], ['Preguntas', '#faq'], ['Ubicación', '#ubicacion'], ['Contacto', '#contacto']];
  const sendForm = e => { e.preventDefault(); const msg = `Hola, soy ${form.name}. Mi teléfono es ${form.phone}. Consulta: ${form.service}. Detalle: ${form.message || 'Quiero consultar un presupuesto.'}`; window.open(wa(msg), '_blank', 'noopener,noreferrer'); };
  const moveVideos = direction => { if (videoTrack.current) { const card = videoTrack.current.querySelector('.video-card'); const step = card ? card.getBoundingClientRect().width + 4 : 300; videoTrack.current.scrollBy({ left: direction * step, behavior: 'smooth' }); } };
  const currentSlug = window.location.pathname.split('/').filter(Boolean)[0] || '';
  const selectedService = services.find(s => s.slug === currentSlug);
  if (selectedService) return <ServiceDetailPage service={selectedService} />;
  return <><header className="topbar"><div className="nav-wrap"><Logo /><nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([t, h]) => <a key={h} href={h} onClick={() => setMenuOpen(false)}>{t}</a>)}</nav><a className="nav-cta" href={wa()} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> CONSULTAR</a><button className="menu-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div></header><main>
    <section className="hero" id="inicio"><div className="hero-bg" /><div className="hero-inner"><div className="hero-copy"><span className="eyebrow hero-location-line"><MapPin size={14} /> RIOBAMBA 5243 <i>·</i> ÁREA DE PROMOCIÓN EL TRIÁNGULO</span><h1>SACABOLLOS<br /><em>SIN PINTAR</em></h1><p>Eliminamos bollos de estacionamiento y daños por granizo, recuperando la forma original de tu auto sin repintar cuando el daño lo permite.</p><div className="hero-actions"><a className="btn btn-yellow" href={wa('Hola, quiero enviar fotos para cotizar un trabajo de sacabollos sin pintar.')} target="_blank" rel="noreferrer"><WhatsAppIcon size={17} /> CONSULTAR POR WHATSAPP</a><a className="btn btn-outline" href="#servicios">VER SERVICIOS <ArrowUpRight size={16} /></a></div><div className="hero-note"><span className="pulse" /> ATENCIÓN DIRECTA Y PRESUPUESTO CLARO</div></div><div className="hero-stamp"><span>ESPECIALISTAS EN</span><b>PDR</b><span>SIN REPINTAR</span></div></div><a className="scroll-cue" href="#numeros">DESCUBRÍ NUESTRO TRABAJO <span>↓</span></a></section>
    <section className="hero-stats" id="numeros" aria-label="Datos de Sacabollos FP"><div className="hero-stats-item"><strong>5+</strong><span>AÑOS DE EXPERIENCIA</span></div><div className="hero-stats-item"><strong>1800+</strong><span>TRABAJOS REALIZADOS</span></div><div className="hero-stats-item"><strong>PDR</strong><span>TÉCNICA DE PRECISIÓN</span></div><div className="hero-stats-item"><strong>100%</strong><span>ATENCIÓN PERSONALIZADA</span></div></section>
    <section className="section works" id="trabajos"><div className="container"><div className="works-top"><SectionHead eyebrow="EN EL TALLER" title="MIRÁ CÓMO TRABAJAMOS" copy="Cuatro videos de trabajos reales realizados en el taller." /><div className="slider-arrows"><button aria-label="Anterior" onClick={() => moveVideos(-1)}><ChevronLeft /></button><button aria-label="Siguiente" onClick={() => moveVideos(1)}><ChevronRight /></button></div></div><div className="video-carousel" ref={videoTrack}><div className="video-track">{workItems.map((item, i) => <article className="video-card" key={item.src || item.href}><div className="video-frame"><VideoPlayer video={item} /></div><div className="video-caption"><span className="video-caption-label"><i /> TÉCNICA PDR</span><a className="video-more" href="/sacabollos-sin-pintar/">VER SERVICIO <ArrowRight size={13} /></a></div></article>)}</div></div></div></section>
    <section className="section services" id="servicios"><div className="container"><SectionHead eyebrow="QUÉ HACEMOS" title="SOLUCIONES EN SACABOLLOS, SIN PINTURA" copy="Nos especializamos en eliminar bollos y abolladuras conservando la pintura original cuando el daño lo permite." /><div className="service-grid">{services.map(s => <article className="service-card" id={`servicio-${s.slug}`} key={s.n}><img className="service-card-photo" src={s.photo} alt={`${s.title}: servicio de sacabollos en Área de Promoción El Triángulo`} width="1200" height="650" loading="lazy" decoding="async" /><div className="service-icon">{s.icon}</div><span className="service-number">{s.n}</span><h3>{s.title}</h3><p>{s.desc}</p><small>{s.detail}</small><a href={`/${s.slug}/`}>MÁS INFORMACIÓN <ArrowUpRight size={14} /></a></article>)}</div></div></section>
    <section className="section about" id="taller"><div className="container about-grid"><div className="about-image about-work-photo"><span className="work-photo-label">TÉCNICA PDR</span><img src="/sacabollos-fp-taller-trabajo.webp" alt="Trabajo de sacabollos sin pintar en Sacabollos FP: reparación de un vehículo con técnica PDR en el taller" width="1086" height="1448" loading="lazy" decoding="async" /></div><div className="about-copy"><SectionHead eyebrow="SACABOLLOS FP" title="ESPECIALISTAS EN SACABOLLOS SIN PINTAR" /><p>En <b>Sacabollos FP</b> nos enfocamos exclusivamente en la reparación de bollos mediante técnicas de desabollado sin pintura. Trabajamos para recuperar la forma original de cada panel y conservar la pintura de fábrica siempre que el daño lo permita.</p><p>Cada trabajo comienza con una evaluación: revisamos el golpe, te explicamos si es apto para PDR y te damos un presupuesto antes de empezar.</p><div className="check-list"><span><Check /> Evaluación de cada abolladura</span><span><Check /> Técnica PDR de precisión</span><span><Check /> Conservación de pintura original</span><span><Check /> Atención directa y personalizada</span></div><a className="btn btn-yellow" href={wa('Hola, quiero consultar por un trabajo de sacabollos.')} target="_blank" rel="noreferrer">HABLAR CON EL TALLER <ArrowUpRight size={16} /></a></div></div></section>

    <section className="why section"><div className="container"><SectionHead eyebrow="NUESTRO DIFERENCIAL" title="POR QUÉ ELEGIR SACABOLLOS PDR" center /><div className="why-grid">{[[<Award />, 'TÉCNICA ESPECIALIZADA', 'Evaluamos cada abolladura para definir el método adecuado.'], [<Wrench />, 'HERRAMIENTAS PDR', 'Trabajamos con herramientas específicas para desabollar.'], [<ShieldCheck />, 'CUIDADO DE LA PINTURA', 'Buscamos conservar el acabado original de fábrica.'], [<Star />, 'TRABAJO DETALLISTA', 'Controlamos reflejos y terminación en cada panel.']].map(([ic, t, d]) => <article key={t}>{ic}<h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
    <ReviewSection />
    <section className="faq section" id="faq"><div className="container faq-layout"><SectionHead eyebrow="FAQ" title="PREGUNTAS FRECUENTES" copy="Resolvemos algunas dudas habituales antes de que nos contactes." /><div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${faqOpen === i ? 'active' : ''}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}><span>{q}</span><b>{faqOpen === i ? '−' : '+'}</b></button>{faqOpen === i && <p>{a}</p>}</div>)}</div></div></section>
    <section className="contact section" id="contacto"><div className="container contact-grid"><div className="contact-copy"><SectionHead eyebrow="HABLEMOS DE TU AUTO" title="CONTANOS QUÉ NECESITÁS" copy="Mandanos fotos del daño y los datos de tu vehículo. Te respondemos para orientarte y coordinar una revisión." /><div className="contact-detail"><WhatsAppIcon /><div><small>WHATSAPP</small><a href={wa()} target="_blank" rel="noreferrer">{BUSINESS.phoneDisplay}</a></div></div><div className="contact-detail"><MapPin /><div><small>UBICACIÓN</small><span>{BUSINESS.address}</span></div></div><div className="contact-detail"><Clock3 /><div><small>ATENCIÓN</small><span>Coordiná tu visita por WhatsApp</span></div></div><div className="contact-detail"><Phone /><div><small>CONSULTAS</small><span>Enviá fotos para una primera evaluación</span></div></div></div><form className="quote-form" onSubmit={sendForm}><div className="form-title"><WhatsAppIcon /> ENVIAR CONSULTA POR WHATSAPP</div><div className="form-row"><label>NOMBRE<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Tu nombre" /></label><label>TELÉFONO<input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="11 1234-5678" /></label></div><label>TIPO DE DAÑO<select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}><option>Sacabollos sin pintar</option><option>Golpe de estacionamiento</option><option>Daños por granizo</option><option>No estoy seguro</option></select></label><label>CONTANOS UN POCO MÁS<textarea rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Marca, modelo y qué daño tiene el vehículo..." /></label><button className="btn btn-green" type="submit"><WhatsAppIcon size={17} /> ENVIAR POR WHATSAPP <ArrowUpRight size={16} /></button><p className="form-note">Al enviar, se abrirá WhatsApp con tu consulta lista para enviar.</p></form></div></section>
    <section className="location section" id="ubicacion"><div className="container"><SectionHead eyebrow="DÓNDE ESTAMOS" title="ENCONTRANOS EN GOOGLE MAPS" copy="Estamos en Área de Promoción El Triángulo. Consultá la ubicación exacta y cómo llegar al taller." center /><div className="location-box"><div><h3>Sacabollos FP</h3><p className="location-locality"><MapPin size={13} /> {BUSINESS.city}</p><p>{BUSINESS.address}</p><p className="local-seo-copy">Realizamos trabajos de sacabollos sin pintar en Área de Promoción El Triángulo y recibimos consultas de Malvinas Argentinas y localidades cercanas como Tortuguitas, Grand Bourg, Pablo Nogués y Los Polvorines. Enviá fotos de tu vehículo y evaluamos si el daño se puede reparar con técnica PDR.</p><a href={BUSINESS.maps} target="_blank" rel="noreferrer">VER UBICACIÓN <ArrowUpRight size={14} /></a></div><div className="map-panel"><iframe title="Ubicación de Sacabollos FP en Google Maps" src="https://www.google.com/maps?q=-34.466447,-58.6882302&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><span className="map-label">SACABOLLOS FP</span></div></div></div></section>
    <section className="final-cta"><div className="container"><span>EL PRÓXIMO PASO ES SIMPLE</span><h2>¿TU AUTO TIENE UN BOLLO?<br />LO VEMOS Y TE PASAMOS PRECIO</h2><p>Mandanos fotos y te orientamos sobre una reparación sin repintar.</p><a className="btn btn-dark" href={wa()} target="_blank" rel="noreferrer"><WhatsAppIcon size={17} /> PEDIR PRESUPUESTO AHORA <ArrowUpRight size={16} /></a></div><b className="watermark">SACABOLLOS FP</b></section>
  </main><footer className="footer"><div className="container"><div className="footer-main"><div><Logo /><p>Especialistas en sacabollos PDR.<br />Recuperamos la forma sin repintar.</p></div><div><h4>EXPLORAR</h4>{nav.map(([t, h]) => <a href={h} key={h}>{t}</a>)}</div><div><h4>CONTACTO</h4><a href={wa()} target="_blank" rel="noreferrer">WhatsApp: {BUSINESS.phoneDisplay}</a><span>{BUSINESS.address}</span><a href={BUSINESS.maps} target="_blank" rel="noreferrer">Ver ubicación</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.</span><span>SACABOLLOS FP · PDR</span></div></div></footer><a className="float-wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><WhatsAppIcon /></a></>;
}
