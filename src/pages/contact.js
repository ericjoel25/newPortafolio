import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faFileLines } from '@fortawesome/free-regular-svg-icons';
import github from '../components/images/github.webp';
import { contactStyle } from '../utils/styles';

export function Contact({ language }) {
  const content = {
    es: {
      eyebrow: 'CONTACTO',
      title: '¿Tienes una idea?',
      intro: 'Cuéntame qué tienes en mente. Siempre estoy abierto a conversar sobre productos, colaboraciones y nuevas oportunidades.',
      email: 'Escríbeme',
      github: 'GitHub',
      resume: 'Currículum',
      footer: 'Diseñado y desarrollado por Eric Joel Marte.',
    },
    en: {
      eyebrow: 'GET IN TOUCH',
      title: 'Have an idea?',
      intro: 'Tell me what you have in mind. I’m always open to talking about products, collaborations, and new opportunities.',
      email: 'Send an email',
      github: 'GitHub',
      resume: 'Resume',
      footer: 'Designed and built by Eric Joel Marte.',
    },
  };
  const text = content[language];

  return (
    <footer className={contactStyle.container}>
      <div className={contactStyle.card}>
        <p className={contactStyle.eyebrow}>{text.eyebrow}</p>
        <h2 className={contactStyle.title}>{text.title}</h2>
        <p className={contactStyle.intro}>{text.intro}</p>
        <div className={contactStyle.ContactIconBody}>
          <a className={contactStyle.cardBtn} href="mailto:ericjoelmarte.m@hotmail.com">
            <FontAwesomeIcon icon={faEnvelope} className={contactStyle.cardIcon} />
            <span>{text.email}</span>
          </a>
          <a className={contactStyle.cardBtn} href="https://github.com/ericjoel25" target="_blank" rel="noreferrer">
            <img src={github} className={contactStyle.github} alt="" />
            <span>{text.github}</span>
          </a>
          <a className={contactStyle.cardBtn} href="/EricJoelMarte.pdf" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faFileLines} className={contactStyle.cardIcon} />
            <span>{text.resume}</span>
          </a>
        </div>
      </div>
      <p className={contactStyle.footerText}>{text.footer}</p>
    </footer>
  );
}
