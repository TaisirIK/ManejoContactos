import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Charts from './Charts';
import ProjectImage from './ProjectImage';
import { projects } from '../data/projects';
import { useAuth } from '../contexts/AuthContext';

function Portfolio() {
  const { user } = useAuth();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % projects.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const activeProject = projects[activeSlide];

  return (
    <div className="portfolio-page">
      <section className="hero panel">
        <div className="hero-copy">
          <p className="eyebrow">Portafolio personal</p>
          <h1>
            Hola, {user?.name || 'creador'}.
            <span>Soy una persona interesada en el desarrollo y la programación.</span>
          </h1>
          <p>
            Tengo conocimientos en C++, Java, HTML, CSS y JavaScript, y me gusta construir soluciones prácticas
            con una base sólida en lógica, estructura y experiencia de usuario.
          </p>
          <div className="hero-actions">
            <Link to={`/projects/${activeProject.id}`} className="primary-button">
              Ver proyecto destacado
            </Link>
            <a href="#skills" className="secondary-button">
              Ver habilidades
            </a>
          </div>
        </div>

        <div className="hero-carousel" aria-label="Carrusel de proyectos destacados">
          <article className="carousel-card">
            <ProjectImage
              src={activeProject.images[0].src}
              fallbackSrc={activeProject.images[0].fallback}
              alt={activeProject.images[0].title}
            />
            <div className="carousel-overlay">
              <p>{activeProject.category}</p>
              <h2>{activeProject.title}</h2>
              <span>{activeProject.summary}</span>
            </div>
          </article>
          <div className="carousel-controls">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                className={index === activeSlide ? 'carousel-dot active' : 'carousel-dot'}
                onClick={() => setActiveSlide(index)}
                aria-label={`Mostrar ${project.title}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <article className="panel stat-card">
          <strong>{projects.length}</strong>
          <span>proyectos documentados</span>
        </article>
        <article className="panel stat-card">
          <strong>7</strong>
          <span>tecnologías y lenguajes en mi base</span>
        </article>
        <article className="panel stat-card">
          <strong>100%</strong>
          <span>interfaz con componentes protegidos</span>
        </article>
      </section>

      <section className="panel projects-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Habilidades</p>
          <h2>Conocimientos técnicos</h2>
          <p>
            Estas son las tecnologías y lenguajes en los que tengo conocimiento. Cuento con 3 años de experiencia
            y he escrito más de 40 mil líneas de código, lo que refleja mi crecimiento y práctica constante.
          </p>
        </div>

        <div className="projects-grid">
          {['C++', 'Java', 'HTML', 'CSS', 'JavaScript', 'React', 'Angular'].map((skill) => (
            <article key={skill} className="project-card">
              <div className="project-card-body">
                <p>Lenguaje</p>
                <h3>{skill}</h3>
                <span>
                  {skill === 'C++'
                    ? 'Conocimiento en programación orientada a objetos y lógica de control.'
                    : skill === 'Java'
                      ? 'Comprensión de estructuras, clases y desarrollo de aplicaciones.'
                      : skill === 'HTML'
                        ? 'Uso de estructura semántica para construir páginas web.'
                        : skill === 'CSS'
                          ? 'Diseño y estilos para mejorar la apariencia y la experiencia visual.'
                          : skill === 'React'
                            ? 'Desarrollo de interfaces dinámicas con componentes reutilizables.'
                            : skill === 'Angular'
                              ? 'Construcción de aplicaciones estructuradas con un framework frontend.'
                          : 'Desarrollo de interactividad y lógica en la interfaz web.'}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Charts projects={projects} />

      <section className="panel projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Proyectos</p>
          <h2>Galería de proyectos personales</h2>
          <p>Selecciona cualquier tarjeta para ver imágenes, videos, código y notas del proceso.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <ProjectImage
                src={project.images[0].src}
                fallbackSrc={project.images[0].fallback}
                alt={project.images[0].title}
              />
              <div className="project-card-body">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.summary}</span>
                <div className="chip-row">
                  {project.stack.slice(0, 3).map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
                <Link to={`/projects/${project.id}`} className="text-button">
                  Ver detalle
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
