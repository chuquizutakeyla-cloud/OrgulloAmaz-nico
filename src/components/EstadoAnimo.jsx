import { useState } from 'react';
import { EMOCIONES_DATA } from '../data/contenido';

export default function EstadoAnimo() {
  const [seleccionada, setSeleccionada] = useState('orgulloso');

  const activa = EMOCIONES_DATA.find((e) => e.id === seleccionada);

  return (
    <section id="animo" className="seccion seccion-blanca" aria-labelledby="animo-title">
      <div className="contenedor-ancho">
        <div className="seccion-header">
          <span className="etiqueta-seccion">Sintonía Emocional y Apoyo</span>
          <h2 id="animo-title">💭 ¿Cómo te sientes hoy respecto a tu identidad?</h2>
          <p>
            Reconocer nuestras emociones es el primer paso para sanar el miedo a las burlas y
            reafirmar la dignidad de nuestras raíces. Elige tu estado de ánimo:
          </p>
        </div>

        {/* Selector de Emociones */}
        <div className="animo-grid" role="group" aria-label="Selecciona tu emoción">
          {EMOCIONES_DATA.map((item) => (
            <button
              key={item.id}
              className={`btn-animo ${seleccionada === item.id ? 'activo' : ''}`}
              onClick={() => setSeleccionada(item.id)}
            >
              <span className="animo-emoji" aria-hidden="true">{item.emoji}</span>
              <span className="animo-label">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Tarjeta de Respuesta Empática */}
        {activa && (
          <div className="animo-card-respuesta">
            <div className="animo-badge-emoji">{activa.emoji}</div>
            <h4>{activa.titulo}</h4>
            <p>{activa.mensaje}</p>

            <blockquote className="animo-cita">
              <em>{activa.frase}</em>
            </blockquote>

            <div className="animo-reto-caja">
              <strong>🎯 {activa.reto}</strong>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

