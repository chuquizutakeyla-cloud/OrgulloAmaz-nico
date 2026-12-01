import { useState } from 'react';
import { GLOSARIO_LORETANO } from '../data/contenido';
import { reproducirQuenaMelodia } from '../utils/sonidoAmazonico';

export default function GlosarioLoretano() {
  const [busqueda, setBusqueda] = useState('');

  const palabrasFiltradas = GLOSARIO_LORETANO.filter(
    (item) =>
      item.palabra.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.significado.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.ejemplo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section id="glosario" className="seccion seccion-blanca" aria-labelledby="glosario-title">
      <div className="contenedor-ancho">
        <div className="seccion-header">
          <span className="etiqueta-seccion">Habla con Orgullo</span>
          <h2 id="glosario-title">🗣️ Diccionario del Habla y Saberes de Loreto</h2>
          <p>
            Nuestro dejo y nuestras expresiones no son "errores": son el resultado del encuentro
            musical entre el castellano y las lenguas originarias amazónicas.
            ¡Búscalas y conócelas sin miedo!
          </p>
        </div>

        {/* Buscador Interactivo */}
        <div className="buscador-glosario-box">
          <div className="input-buscador-wrapper">
            <span className="lupa-icon" aria-hidden="true">🔍</span>
            <input
              type="text"
              placeholder="Busca una palabra (ej. huambrillo, changar, humisha, avispa)..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="input-buscador"
            />
            {busqueda && (
              <button className="btn-limpiar" onClick={() => setBusqueda('')}>
                ✕
              </button>
            )}
          </div>
          <span className="conteo-resultados">
            Mostrando {palabrasFiltradas.length} de {GLOSARIO_LORETANO.length} expresiones
          </span>
        </div>

        {/* Grid de Palabras */}
        <div className="grid-glosario">
          {palabrasFiltradas.map((item, idx) => (
            <div key={idx} className="tarjeta-palabra">
              <div className="palabra-header">
                <h3>{item.palabra}</h3>
                <button
                  type="button"
                  className="btn-escuchar-palabra"
                  onClick={reproducirQuenaMelodia}
                  title="Tocar acorde tradicional"
                >
                  🎶
                </button>
                <span className="tag-tipo">{item.tipo}</span>
              </div>
              <p className="palabra-significado">
                <strong>Significado:</strong> {item.significado}
              </p>
              <div className="palabra-ejemplo">
                <span className="comillas">“</span>
                <em>{item.ejemplo}</em>
                <span className="comillas">”</span>
              </div>
              <div className="palabra-valor">
                <span aria-hidden="true">💚</span>
                <small>{item.valor}</small>
              </div>
            </div>
          ))}

          {palabrasFiltradas.length === 0 && (
            <div className="sin-resultados">
              <p>No encontramos ninguna expresión con "{busqueda}".</p>
              <button className="btn-cta-primario" onClick={() => setBusqueda('')}>
                Ver todas las palabras
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
