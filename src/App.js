import { useEffect, useRef, useState } from 'react';
import './App.css';
import {appStyle}  from './utils/styles'; 
import {Home, Myprojects, Skill, Contact} from './pages'; 
import {englishIcon, spanishIcon} from '../src/components/images'; 

export default function App() {
 
  const homeRef = useRef();
  const projectRef = useRef();
  const skillRef = useRef();
  const contactRef = useRef();
  const [language, setLanguage] = useState('es'); 

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const scrollTo =  (refView) => {
     refView?.current?.scrollIntoView({behavior: 'smooth'})
  }
 

  function changeLanguage(){
     const data = {es:'en', en:'es'}
     setLanguage((prev)=> data[prev])

  }
  const headerText = {
     es: ["Inicio", "Proyectos", "Habilidades", "Contacto"],
     en: ["Home", "Projects", "Skills", "Contact"],
  }
  const navLabels = headerText[language];

  return (
    <main className={appStyle.container}>
        <nav className={`${appStyle.header} glass`}>
         <button className={appStyle.headerBrand} onClick={() => scrollTo(homeRef)} aria-label="Eric Joel Marte, inicio">
           <span className={appStyle.brandMark}>EJ</span>
           <span>Eric Joel Marte</span>
         </button>
         <div className={appStyle.headerLinks}>
           <button className={appStyle.headerBtn} onClick={() => scrollTo(homeRef)}>{navLabels[0]}</button>
           <button className={appStyle.headerBtn} onClick={() => scrollTo(projectRef)}>{navLabels[1]}</button>
           <button className={appStyle.headerBtn} onClick={() => scrollTo(skillRef)}>{navLabels[2]}</button>
           <button className={appStyle.headerBtn} onClick={() => scrollTo(contactRef)}>{navLabels[3]}</button>
           <button className={`${appStyle.headerBtn} ${appStyle.languageBtn}`} onClick={changeLanguage} aria-label={language === 'es' ? 'Switch to English' : 'Cambiar a español'}>
             <span>{language === 'es' ? 'EN' : 'ES'}</span>
             <img src={language === 'es' ? englishIcon : spanishIcon} className={appStyle.headerIcon} alt="" />
           </button>
         </div>
       </nav>
       <article className={appStyle.body}>
         <section ref={homeRef} className={appStyle.Home}>
           <Home callback={() => scrollTo(projectRef)} language={language} />
         </section>
         <section id="projects" ref={projectRef} className={appStyle.Projects}>
           <Myprojects language={language} />
         </section>
         <section ref={skillRef} className={appStyle.Skill}>
           <Skill language={language} />
         </section>
         <section id="contact" ref={contactRef} className={appStyle.Contact}>
           <Contact language={language} />
         </section>
       </article>
    </main>
  );
}



