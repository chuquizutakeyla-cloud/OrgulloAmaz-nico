import { ESTADISTICAS_LORETO } from '../data/contenido';

export default function Stats() {
  return (
    <aside className="stats-bar" aria-label="Cifras de Identidad de Loreto">
      {ESTADISTICAS_LORETO.map((stat) => (
        <div key={stat.id} className="stat-item">
          <div className="stat-icon" aria-hidden="true">
            {stat.icono}
          </div>
          <div className="stat-info">
            <strong>{stat.valor} {stat.titulo}</strong>
            <span>{stat.desc}</span>
          </div>
        </div>
      ))}
    </aside>
  );
}

