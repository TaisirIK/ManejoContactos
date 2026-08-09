import React from 'react';

function Charts({ projects }) {
  const totalProjects = projects.length;
  const averageCompletion = Math.round(
    projects.reduce((accumulator, project) => accumulator + project.metrics.completion, 0) / totalProjects,
  );
  const averageSatisfaction = Math.round(
    projects.reduce((accumulator, project) => accumulator + project.metrics.satisfaction, 0) / totalProjects,
  );
  const averageDelivery = Math.round(
    projects.reduce((accumulator, project) => accumulator + project.metrics.delivery, 0) / totalProjects,
  );

  const chartItems = [
    { label: 'Finalización', value: averageCompletion, color: '#f59e0b' },
    { label: 'Satisfacción', value: averageSatisfaction, color: '#14b8a6' },
    { label: 'Entrega', value: averageDelivery, color: '#fb7185' },
  ];

  return (
    <section className="panel charts-panel" aria-labelledby="charts-title">
      <div className="section-heading">
        <p className="eyebrow">Charts</p>
        <h2 id="charts-title">Resumen visual del portafolio</h2>
        <p>
          Esta vista sintetiza el estado de avance, la satisfacción promedio y la consistencia de entrega de los
          proyectos personales.
        </p>
      </div>

      <div className="charts-layout">
        <div className="chart-card">
          <div className="chart-summary">
            <strong>{totalProjects}</strong>
            <span>proyectos documentados</span>
          </div>
          <svg viewBox="0 0 360 240" className="bar-chart" role="img" aria-label="Gráfica de barras de métricas">
            <rect x="0" y="0" width="360" height="240" rx="24" fill="#0f172a" />
            {chartItems.map((item, index) => {
              const height = item.value * 1.4;
              const x = 64 + index * 92;
              const y = 180 - height;

              return (
                <g key={item.label}>
                  <rect x={x} y={y} width="52" height={height} rx="14" fill={item.color} opacity="0.92" />
                  <text x={x + 26} y="204" textAnchor="middle" fill="#e2e8f0" fontSize="13">
                    {item.label}
                  </text>
                  <text x={x + 26} y={y - 10} textAnchor="middle" fill="#f8fafc" fontSize="18" fontWeight="700">
                    {item.value}%
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="chart-list">
          {chartItems.map((item) => (
            <article key={item.label} className="metric-row">
              <div>
                <span className="metric-label">{item.label}</span>
                <strong>{item.value}%</strong>
              </div>
              <div className="metric-track" aria-hidden="true">
                <span style={{ width: `${item.value}%`, background: item.color }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Charts;
