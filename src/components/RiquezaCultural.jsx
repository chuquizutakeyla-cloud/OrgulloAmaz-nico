import { useState } from 'react';
import { RIQUEZA_CULTURAL } from '../data/contenido';
import {
  reproducirGolpeBombo,
  iniciarRitmoBombo,
  detenerRitmoBombo,
  reproducirQuenaMelodia,
  iniciarLluviaSelva,
  detenerLluviaSelva,
} from '../utils/sonidoAmazonico';

export default function RiquezaCultural() {
  const [tabActiva, setTabActiva] = useState('musica');
  const [ritmoActivo, setRitmoActivo] = useState(false);
  const [lluviaActiva, setLluviaActiva] = useState(false);

  const dataActual = RIQUEZA_CULTURAL.find((c) => c.id === tabActiva);

  const toggleRitmoBombo = () => {
    if (!ritmoActivo) {
      iniciarRitmoBombo();
      setRitmoActivo(true);
    } else {
      detenerRitmoBombo();
      setRitmoActivo(false);
    }
  };

  const toggleLluvia = () => {
    if (!lluviaActiva) {
      iniciarLluviaSelva();
      setLluviaActiva(true);
    } else {
      detenerLluviaSelva();
      setLluviaActiva(false);
    }
  };

  return (
    <section id="riqueza" className="seccion seccion-celeste" aria-labelledby="riqueza-title">
      <div className="contenedor-ancho">
        <div className="seccion-header">
          <span className="etiqueta-seccion">Nuestra Riqueza Cultural</span>
          <h2 id="riqueza-title">El tesoro vivo que llevamos en la sangre</h2>
          <p>
            Loreto no necesita imitar modas foráneas para brillar. Nuestra música, vestimentas,
            tintes y lenguas representan siglos de convivencia sabia y alegre con la selva.
          </p>
        </div>

        {/* Simulador Sonoro Interactivo de la Amazonía */}
        <div className="caja-reproductor-sonidos" role="region" aria-label="Simulador de sonidos de la selva">
          <div className="sonidos-header">
            <h4>Laboratorio Sonoro de la Amazonía (Interactivo)</h4>
            <p>Toca los botones para escuchar ritmos y elementos naturales sintetizados en vivo:</p>
          </div>
          <div className="sonidos-botones">
            <button
              className={`btn-sonido ${ritmoActivo ? 'activo' : ''}`}
              onClick={toggleRitmoBombo}
            >
              <span>🥁</span>
              <span>{ritmoActivo ? 'Detener Pandilla' : 'Ritmo de Bombo Baile'}</span>
            </button>
            <button className="btn-sonido" onClick={reproducirGolpeBombo}>
              <span>💥</span>
              <span>Golpe Seco de Bombo</span>
            </button>
            <button className="btn-sonido" onClick={reproducirQuenaMelodia}>
              <span>🎶</span>
              <span>Melodía de Quena</span>
            </button>
            <button
              className={`btn-sonido ${lluviaActiva ? 'activo' : ''}`}
              onClick={toggleLluvia}
            >
              <span>🌧️</span>
              <span>{lluviaActiva ? 'Pausar Lluvia' : 'Lluvia en la Selva'}</span>
            </button>
          </div>
        </div>

        {/* Pestañas de Riqueza */}
        <div className="cultura-tabs" role="tablist">
          {RIQUEZA_CULTURAL.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={tabActiva === cat.id}
              className={`btn-cultura-tab ${tabActiva === cat.id ? 'activo' : ''}`}
              onClick={() => setTabActiva(cat.id)}
            >
              {cat.nombre}
            </button>
          ))}
        </div>

        {/* Contenido de la Categoría Activa */}
        {dataActual && (
          <div className="cultura-showcase">
            <div className="cultura-detalle-grid">
              <div className="cultura-info">
                <h3>{dataActual.titulo}</h3>
                <p>{dataActual.descripcion}</p>

                <div className="cultura-elementos-grid">
                  {dataActual.elementos.map((item, idx) => (
                    <div key={idx} className="elemento-card">
                      <strong>✨ {item.nombre}</strong>
                      <p>{item.detalle}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cultura-visual-card">
                <div className="visual-icon" aria-hidden="true">
                  {dataActual.iconoVisual}
                </div>
                <p className="visual-quote">{dataActual.frase}</p>
                <div className="visual-badge">100% Loreto</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

