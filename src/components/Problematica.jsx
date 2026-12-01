import { useState } from 'react';
import { CASOS_REALES } from '../data/contenido';

export default function Problematica() {
  const [filtro, setFiltro] = useState('todos');

  const casosFiltrados =
    filtro === 'todos'
      ? CASOS_REALES
      : CASOS_REALES.filter((c) => c.categoria === filtro);

  return (
    <section id="problematica" className="seccion seccion-blanca" aria-labelledby="prob-title">
      <div className="contenedor-ancho">
        <div className="seccion-header">
          <span className="etiqueta-seccion">Problemática y Casos Reales</span>
          <h2 id="prob-title">¿Por qué estamos perdiendo lo nuestro?</h2>
          <p>
            En Loreto, la discriminación y la burla hacen que muchos jóvenes apaguen su dejo,
            escondan sus apellidos o dejen morir las lenguas y danzas de sus abuelos.
            Conoce casos reales documentados y reflexiona sobre cómo frenar esta pérdida.
          </p>
        </div>

        {/* Filtros Interactivos de Casos */}
        <div className="filtros-casos" role="group" aria-label="Filtrar por problemática">
          <button
            className={`btn-filtro ${filtro === 'todos' ? 'activo' : ''}`}
            onClick={() => setFiltro('todos')}
          >
            Todos ({CASOS_REALES.length})
          </button>
          <button
            className={`btn-filtro ${filtro === 'lenguas' ? 'activo' : ''}`}
            onClick={() => setFiltro('lenguas')}
          >
            🗣️ Lenguas (Kukama / Ikitu)
          </button>
          <button
            className={`btn-filtro ${filtro === 'acento' ? 'activo' : ''}`}
            onClick={() => setFiltro('acento')}
          >
            😔 Acento y Apellidos
          </button>
          <button
            className={`btn-filtro ${filtro === 'servicios' ? 'activo' : ''}`}
            onClick={() => setFiltro('servicios')}
          >
            🏛️ Servicios Públicos
          </button>
          <button
            className={`btn-filtro ${filtro === 'costumbres' ? 'activo' : ''}`}
            onClick={() => setFiltro('costumbres')}
          >
            👘 Ropa y Danzas Guardadas
          </button>
        </div>

        {/* Grid de Casos */}
        <div className="grid-casos">
          {casosFiltrados.map((caso) => (
            <article key={caso.id} className="card-caso">
              <div className="card-caso-top">
                <span className={`card-caso-tag ${caso.tagClase}`}>{caso.tag}</span>
                <span className="card-caso-lugar">{caso.lugar}</span>
              </div>

              <h3>
                <span aria-hidden="true">{caso.icono}</span> {caso.titulo}
              </h3>

              <p className="descripcion">{caso.descripcion}</p>

              <div className="testimonio-box">
                <p>{caso.testimonio}</p>
                <span className="testimonio-autor">{caso.autor}</span>
              </div>

              <div className="accion-propuesta">
                <strong>💡 Qué podemos hacer:</strong>
                <span> {caso.accion}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
