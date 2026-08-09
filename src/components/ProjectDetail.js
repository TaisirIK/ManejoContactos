import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProjectImage from './ProjectImage';
import { projects } from '../data/projects';

function ProjectDetail() {
  const { id } = useParams();
  const project = useMemo(() => projects.find((candidate) => candidate.id === id), [id]);
  const [activeTab, setActiveTab] = useState('Resumen');
  const [openItem, setOpenItem] = useState('Imágenes');

  if (!project) {
    return (
      <section className="panel project-detail empty-state">
        <h1>Proyecto no encontrado</h1>
        <p>Revisa el identificador o vuelve al listado principal.</p>
        <Link to="/portfolio" className="primary-button">
          Volver al portafolio
        </Link>
      </section>
    );
  }

  const tabs = ['Resumen', 'Evidencias', 'Código'];
  const accordionItems = [
    {
      title: 'Imágenes',
      content: project.images,
    },
    {
      title: 'Videos',
      content: project.videos,
    },
    {
      title: 'Enlaces',
      content: project.links,
    },
    {
      title: 'Cronología',
      content: project.timeline,
    },
  ];

  return (
    <section className="project-detail panel">
      <div className="detail-header">
        <div>
          <p className="eyebrow">Detalle del proyecto</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </div>
        <Link to="/portfolio" className="secondary-button">
          Volver al portafolio
        </Link>
      </div>

      <div className="tab-bar" role="tablist" aria-label="Secciones del proyecto">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? 'tab-button active' : 'tab-button'}
            onClick={() => setActiveTab(tab)}
            role="tab"
            aria-selected={activeTab === tab}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Resumen' ? (
        <div className="detail-grid">
          <article className="detail-block">
            <h2>Información general</h2>
            <p>{project.impact}</p>
            <div className="chip-row">
              {project.stack.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </article>

          <article className="detail-block metrics-box">
            <h2>Métricas del proyecto</h2>
            <div className="metric-list">
              <div>
                <span>Finalización</span>
                <strong>{project.metrics.completion}%</strong>
              </div>
              <div>
                <span>Satisfacción</span>
                <strong>{project.metrics.satisfaction}%</strong>
              </div>
              <div>
                <span>Entrega</span>
                <strong>{project.metrics.delivery}%</strong>
              </div>
            </div>
          </article>
        </div>
      ) : null}

      {activeTab === 'Evidencias' ? (
        <div className="accordion-list">
          {accordionItems.map((item) => (
            <article key={item.title} className="accordion-item">
              <button type="button" className="accordion-trigger" onClick={() => setOpenItem(item.title)}>
                <span>{item.title}</span>
                <strong>{openItem === item.title ? '−' : '+'}</strong>
              </button>
              {openItem === item.title ? (
                <div className="accordion-panel">
                  {item.title === 'Imágenes' ? (
                    <div className="evidence-grid">
                      {project.images.map((image) => (
                        <figure key={image.title}>
                          <ProjectImage src={image.src} fallbackSrc={image.fallback} alt={image.title} />
                          <figcaption>{image.title}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : null}

                  {item.title === 'Videos' ? (
                    <div className="evidence-grid video-grid">
                      {project.videos.map((video) => (
                        <article key={video.title} className="video-card">
                          <iframe
                            title={video.title}
                            src={video.url}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                          <h3>{video.title}</h3>
                          <p>{video.note}</p>
                        </article>
                      ))}
                    </div>
                  ) : null}

                  {item.title === 'Enlaces' ? (
                    <ul className="link-list">
                      {project.links.map((link) => (
                        <li key={link.label}>
                          <a href={link.url} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.title === 'Cronología' ? (
                    <ol className="timeline-list">
                      {project.timeline.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  ) : null}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}

      {activeTab === 'Código' ? (
        <div className="code-grid">
          {project.codeSnippets.map((snippet) => (
            <article key={snippet.title} className="code-card">
              <h2>{snippet.title}</h2>
              <pre>
                <code>{snippet.code}</code>
              </pre>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default ProjectDetail;
