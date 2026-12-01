import { useState } from 'react';
import { PREGUNTAS_QUIZ } from '../data/contenido';
import { reproducirGolpeBombo, reproducirQuenaMelodia } from '../utils/sonidoAmazonico';

export default function Quiz() {
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [puntaje, setPuntaje] = useState(0);
  const [terminado, setTerminado] = useState(false);

  const pregunta = PREGUNTAS_QUIZ[indice];
  const yaRespondio = respuestas[indice] !== undefined;

  const seleccionarOpcion = (idx) => {
    if (yaRespondio) return;

    const esCorrecta = pregunta.opciones[idx].correcta;
    setRespuestas({ ...respuestas, [indice]: idx });

    if (esCorrecta) {
      setPuntaje((p) => p + 1);
      reproducirGolpeBombo();
    }
  };

  const siguiente = () => {
    if (indice + 1 < PREGUNTAS_QUIZ.length) {
      setIndice((i) => i + 1);
    } else {
      setTerminado(true);
      reproducirQuenaMelodia();
    }
  };

  const reiniciar = () => {
    setIndice(0);
    setRespuestas({});
    setPuntaje(0);
    setTerminado(false);
  };

  const porcentaje = Math.round(((indice + (yaRespondio ? 1 : 0)) / PREGUNTAS_QUIZ.length) * 100);

  return (
    <section id="quiz" className="seccion seccion-menta" aria-labelledby="quiz-title">
      <div className="contenedor-ancho">
        <div className="seccion-header">
          <span className="etiqueta-seccion">Quiz Interactivo de Identidad</span>
          <h2 id="quiz-title">🎯 ¿Qué tanto defiendes y valoras tu cultura?</h2>
          <p>
            Enfrenta situaciones reales sobre cómo reaccionar frente a la discriminación,
            la burla hacia el acento y la revitalización de nuestras lenguas originarias.
          </p>
        </div>

        <div className="quiz-wrapper">
          {!terminado ? (
            <>
              {/* Barra de Progreso Visual */}
              <div className="quiz-barra-progreso">
                <div className="barra-fondo">
                  <div className="barra-relleno" style={{ width: `${porcentaje}%` }}></div>
                </div>
                <div className="progreso-textos">
                  <span>Pregunta {indice + 1} de {PREGUNTAS_QUIZ.length}</span>
                  <span>Aciertos: {puntaje}</span>
                </div>
              </div>

              <h3 className="pregunta-titulo">{pregunta.pregunta}</h3>

              <div className="opciones-quiz">
                {pregunta.opciones.map((op, oIdx) => {
                  const elegida = respuestas[indice] === oIdx;
                  let estiloClase = 'btn-opcion';

                  if (yaRespondio) {
                    if (op.correcta) {
                      estiloClase += ' correcta';
                    } else if (elegida && !op.correcta) {
                      estiloClase += ' incorrecta';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={yaRespondio}
                      className={estiloClase}
                      onClick={() => seleccionarOpcion(oIdx)}
                    >
                      <span className="opcion-texto">{op.texto}</span>
                      {yaRespondio && op.correcta && (
                        <span className="badge-acierto">✓ Correcto</span>
                      )}
                      {yaRespondio && elegida && !op.correcta && (
                        <span className="badge-error">✕ Reflexiona</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {yaRespondio && (
                <div
                  className={`feedback-quiz ${
                    pregunta.opciones[respuestas[indice]].correcta ? 'ok' : 'error'
                  }`}
                  role="alert"
                >
                  <p>{pregunta.explicacion}</p>
                </div>
              )}

              <div className="quiz-acciones">
                {yaRespondio && (
                  <button className="btn-siguiente-quiz" onClick={siguiente}>
                    {indice + 1 < PREGUNTAS_QUIZ.length ? 'Siguiente Pregunta →' : 'Ver Mi Resultado 🏆'}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="quiz-completado">
              <div className="trofeo" aria-hidden="true">🏆🌿</div>
              <h3>¡Excelente Desempeño Cultural!</h3>
              <p className="puntaje-final">
                Obtuviste <strong>{puntaje}</strong> de <strong>{PREGUNTAS_QUIZ.length}</strong> puntos
              </p>
              <div className="mensaje-resultado">
                {puntaje === PREGUNTAS_QUIZ.length ? (
                  <p>
                    🌟 <strong>¡Orgullo Loretano de Oro!</strong> Tienes una conciencia cultural
                    impecable. Sabes que valorar nuestro acento, nuestras lenguas Kukama e Ikitu y
                    nuestras danzas es el camino para un Loreto sin discriminación.
                  </p>
                ) : (
                  <p>
                    🌱 <strong>¡Buen aprendizaje!</strong> Cada pregunta es una oportunidad para
                    comprender por qué no debemos permitir que el "qué dirán" o las burlas apaguen la
                    música y la vestimenta de nuestros abuelos.
                  </p>
                )}
              </div>
              <button className="btn-cta-primario" onClick={reiniciar}>
                🔄 Volver a Intentar
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

