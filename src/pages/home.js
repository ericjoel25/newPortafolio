import { homeStyle } from '../utils/styles';
import { mePhoto } from '../components/images';

export function Home({ callback, language }) {
  const content = {
    en: {
      eyebrow: 'WEB DEVELOPER · DIGITAL PRODUCT BUILDER',
      greeting: "Hi, I'm",
      role: 'I build thoughtful digital experiences for real-world ideas.',
      intro: 'I’m Eric Joel Marte, a web and mobile developer focused on turning complex ideas into useful, human-centered products.',
      projects: 'Explore my work',
      contact: 'Let’s talk',
      available: 'Open to new opportunities',
      aboutLabel: 'A little about me',
      aboutTitle: 'From the first sketch to the final release.',
      aboutText: 'I work across the full product journey—from responsive interfaces to backend integrations—with a focus on usability, performance, and details that make a product feel right.',
    },
    es: {
      eyebrow: 'DESARROLLO WEB · PRODUCTOS DIGITALES',
      greeting: 'Hola, soy',
      role: 'Creo experiencias digitales útiles para ideas del mundo real.',
      intro: 'Soy Eric Joel Marte, desarrollador web y móvil. Me enfoco en convertir ideas complejas en productos claros, funcionales y centrados en las personas.',
      projects: 'Explora mis proyectos',
      contact: 'Hablemos',
      available: 'Disponible para nuevos proyectos',
      aboutLabel: 'Un poco sobre mí',
      aboutTitle: 'De la primera idea al producto listo.',
      aboutText: 'Trabajo en todo el proceso: desde interfaces responsivas hasta integraciones de backend, cuidando la experiencia, el rendimiento y esos detalles que hacen que un producto se sienta bien.',
    },
  };
  const text = content[language];

  return (
    <div>
      <section className={homeStyle.container}>
        <article className={homeStyle.article}>
          <p className={homeStyle.eyebrow}>
            <span className={homeStyle.statusDot} />
            {text.eyebrow}
          </p>
          <p className={homeStyle.greeting}>{text.greeting}</p>
          <h1 className={homeStyle.title}>Eric Joel Marte<span>.</span></h1>
          <p className={homeStyle.title2}>{text.role}</p>
          <p className={homeStyle.intro}>{text.intro}</p>
          <div className={homeStyle.actions}>
            <button type="button" className={homeStyle.btnPrimary} onClick={callback}>
              {text.projects}<span aria-hidden="true">↗</span>
            </button>
            <a className={homeStyle.btnSecondary} href="#contact">{text.contact}</a>
          </div>
          <div className={homeStyle.availability}>
            <span className={homeStyle.availabilityDot} />
            {text.available}
          </div>
        </article>
        <article className={homeStyle.article2}>
          <div className={homeStyle.photoFrame}>
            <img src={mePhoto} alt="Eric Joel Marte" className={homeStyle.Img} />
          </div>
          <div className={homeStyle.photoCaption}>
            <span>ERIC JOEL MARTE</span>
            <span>DEV · DESIGN · BUILD</span>
          </div>
        </article>
      </section>
      <section className={homeStyle.container2}>
        <div className={homeStyle.aboutLabel}>{text.aboutLabel}</div>
        <div className={homeStyle.aboutContent}>
          <h2 className={homeStyle.title3}>{text.aboutTitle}</h2>
          <p className={homeStyle.text}>{text.aboutText}</p>
        </div>
      </section>
    </div>
  );
}
