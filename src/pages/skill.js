import firebaseIcon from '../components/images/Firebase.webp';
import HTMLIcon from '../components/images/HTML.webp';
import CssIcon from '../components/images/CSS.webp';
import Javascript from '../components/images/Javascript.webp';
import ReactIcon from '../components/images/React.webp';
import ReactNativeIcon from '../components/images/ReactNative.webp';
import ExpoIcon from '../components/images/Expo.webp';
import TauriIcon from '../components/images/Tauri.webp';
import GitIcon from '../components/images/Git.webp';
import { scriptIcon, sqlIcon } from '../components/images';
import { skillStyle } from '../utils/styles';

const skills = [
  { title: 'HTML', image: HTMLIcon },
  { title: 'CSS', image: CssIcon },
  { title: 'JavaScript', image: Javascript },
  { title: 'React', image: ReactIcon },
  { title: 'Firebase', image: firebaseIcon },
  { title: 'React Native', image: ReactNativeIcon },
  { title: 'Expo', image: ExpoIcon },
  { title: 'Tauri', image: TauriIcon },
  { title: 'Git', image: GitIcon },
  { title: 'Google Apps Script', image: scriptIcon },
  { title: 'SQL', image: sqlIcon },
];

export function Skill({ language }) {
  const title = language === 'es' ? 'Tecnologías que uso' : 'Tools I work with';
  const description = language === 'es'
    ? 'Una selección de herramientas para crear y lanzar productos digitales.'
    : 'A selection of tools I use to build and ship digital products.';

  return (
    <section className={skillStyle.container}>
      <header className={skillStyle.heading}>
        <p className={skillStyle.eyebrow}>{language === 'es' ? 'MI CAJA DE HERRAMIENTAS' : 'MY TOOLKIT'}</p>
        <h2 className={skillStyle.title}>{title}</h2>
        <p className={skillStyle.description}>{description}</p>
      </header>
      <div className={skillStyle.bodyCard}>
        {skills.map((skill) => (
          <article className={skillStyle.card} key={skill.title}>
            <img src={skill.image} alt="" className={skillStyle.Image} loading="lazy" />
            <span className={skillStyle.imageText}>{skill.title}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
