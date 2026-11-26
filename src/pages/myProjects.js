import {
  cobrappImg,
  granjaImg,
  ortografiaImg,
  phoneimg,
  seguridadImg,
  tuventasImg,
} from '../components/images';
import '../Proyectos.css';

const projects = [
  {
    id: 'cobrapp',
    image: cobrappImg,
    category: { es: 'Fintech · Aplicación Android', en: 'Fintech · Android app' },
    name: 'Cobrapp',
    description: {
      es: 'Administra clientes, préstamos, cuotas y cobros desde una sola aplicación, diseñada para prestamistas y cobradores.',
      en: 'Manage clients, loans, installments, and collections in one app built for lenders and collectors.',
    },
    tags: ['Android', 'Préstamos', 'Cobros'],
    link: 'https://cobrapp.net/',
    visual: 'visual-wide',
  },
  {
    id: 'tuventas',
    image: tuventasImg,
    category: { es: 'Negocios · Aplicación Android', en: 'Business · Android app' },
    name: 'TuVentas',
    description: {
      es: 'Ayuda a pequeños negocios a registrar ventas, controlar cobros e inventario y respaldar sus datos.',
      en: 'Helps small businesses track sales, collections, and inventory, with data backup built in.',
    },
    tags: ['Android', 'Ventas', 'Inventario'],
    link: 'https://tuventas.net/',
    visual: 'visual-phone',
  },
  {
    id: 'ortografia',
    image: ortografiaImg,
    category: { es: 'Educación · Aplicación móvil', en: 'Education · Mobile app' },
    name: 'Ortografía-Básica',
    description: {
      es: 'Aplicación Android para aprender ortografía en español con notas, diccionario y ejercicios.',
      en: 'An Android app for learning Spanish spelling with notes, a dictionary, and exercises.',
    },
    tags: ['React Native', 'Firebase', 'Node.js'],
    link: 'https://play.google.com/store/apps/details?id=com.ericjoel.OrtografiaBasica&pcampaignid=web_share',
    visual: 'visual-app',
  },
  {
    id: 'granja',
    image: granjaImg,
    category: { es: 'Web · Gestión', en: 'Web · Management' },
    name: 'Granja M&D',
    description: {
      es: 'Herramientas digitales para organizar y administrar las operaciones de una granja.',
      en: 'Digital tools for organizing and managing farm operations.',
    },
    tags: ['React', 'Firebase', 'JavaScript'],
    visual: 'visual-app',
  },
  {
    id: 'urban-security',
    image: seguridadImg,
    category: { es: 'Móvil · Seguridad', en: 'Mobile · Security' },
    name: 'Urban Security',
    description: {
      es: 'Una experiencia móvil pensada para conectar a las personas con información de seguridad.',
      en: 'A mobile experience designed to connect people with useful safety information.',
    },
    tags: ['React Native', 'Node.js', 'Firebase'],
    visual: 'visual-app',
  },
  {
    id: 'phone-app',
    image: phoneimg,
    category: { es: 'Escritorio · Comunicación', en: 'Desktop · Communication' },
    name: 'Phone App',
    description: {
      es: 'Aplicación de escritorio para integrar funciones de comunicación con servicios web.',
      en: 'A desktop app that connects communication features with web services.',
    },
    tags: ['Tauri', 'Twilio', 'React'],
    visual: 'visual-app',
  },
];

export function Myprojects({ language }) {
  const content = {
    es: {
      eyebrow: 'TRABAJO SELECCIONADO',
      title: 'Proyectos que ya están en marcha.',
      intro: 'Productos digitales hechos para resolver necesidades reales, desde aplicaciones móviles hasta experiencias web.',
      visit: 'Visitar proyecto',
      open: 'Se abre en una pestaña nueva',
      tags: 'Tecnologías y características',
    },
    en: {
      eyebrow: 'SELECTED WORK',
      title: 'Projects out in the world.',
      intro: 'Digital products built to solve real needs, from mobile apps to web experiences.',
      visit: 'Visit project',
      open: 'Opens in a new tab',
      tags: 'Technologies and features',
    },
  };
  const text = content[language];

  return (
    <section className="proyectos-section">
      <header className="container-header">
        <p className="section-eyebrow">{text.eyebrow}</p>
        <h2 className="titulo-seccion">{text.title}</h2>
        <p className="section-intro">{text.intro}</p>
      </header>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`proyecto-card ${index < 2 ? 'proyecto-card-featured' : ''}`}
          >
            <div className={`img-container ${project.visual}`}>
              <img src={project.image} alt={`${project.name} app preview`} loading={index > 1 ? 'lazy' : 'eager'} />
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="proyecto-info">
              <p className="project-category">{project.category[language]}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description[language]}</p>
              <ul className="project-tags" aria-label={text.tags}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {project.link && (
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${text.visit}: ${project.name} (${text.open})`}>
                  {text.visit}<span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
