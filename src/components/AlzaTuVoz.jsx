import { useState, useEffect } from 'react';
import { DISTRITOS_LORETO } from '../data/contenido';
import { reproducirGolpeBombo } from '../utils/sonidoAmazonico';

const VOCES_INICIALES = [
  {
    id: 1,
    nombre: 'Valeria Ríos Ahuanari',
    distrito: 'Belén (Maynas)',
    mensaje: 'Crecí en la zona baja de Belén y me decían que apagara mi dejo charapa. Hoy enseño a mis primitos a hablarlo con orgullo y alegría.',
    likes: 34,
    fecha: 'Hoy',
  },
  {
    id: 2,
    nombre: 'Carlos Murayari Canayo',
    distrito: 'Punchana (Maynas)',
    mensaje: 'Mi apellido tiene historia kukama. Antes me daba vergüenza, ahora lo llevo como una medalla de honor.',
    likes: 28,
    fecha: 'Ayer',
  },
  {
    id: 3,
    nombre: 'Keyla Chuquizuta',
    distrito: 'Iquitos Centro (Maynas)',
    mensaje: 'Loreto vive en cada una de nosotras. ¡Ni un paso atrás frente a la discriminación cultural en colegios y calles!',
    likes: 45,
    fecha: '24 Nov',
  },
  {
    id: 4,
    nombre: 'Milagros Yumbato',
    distrito: 'Nauta (Río Marañón / Loreto)',
    mensaje: 'En Nauta los jóvenes cantamos rap en Kukama. Nuestra lengua no va a morir mientras sigamos respirando.',
    likes: 22,
    fecha: '23 Nov',
  },
  {
    id: 5,
    nombre: 'Mateo Curitima',
    distrito: 'San Antonio de Pintuyacu (Nanay / Maynas)',
    mensaje: 'Hablo Ikitu y amo mi tierra. La verdadera modernidad es no olvidar de dónde venimos.',
    likes: 19,
    fecha: '22 Nov',
  },
];

export default function AlzaTuVoz() {
  const [nombre, setNombre] = useState('');
  const [distrito, setDistrito] = useState(DISTRITOS_LORETO[0]);
  const [mensaje, setMensaje] = useState('');
  const [compromisos, setCompromisos] = useState({
    raices: true,
    danzas: true,
    solidaridad: true,
  });

  const [alerta, setAlerta] = useState(null);
  const [credencialGenerada, setCredencialGenerada] = useState(false);

  // Muro de voces guardado en localStorage
  const [voces, setVoces] = useState(() => {
    try {
      const guardadas = localStorage.getItem('voces_orgullo_amazonico');
      return guardadas ? JSON.parse(guardadas) : VOCES_INICIALES;
    } catch {
      return VOCES_INICIALES;
    }
  });

  useEffect(() => {
    localStorage.setItem('voces_orgullo_amazonico', JSON.stringify(voces));
  }, [voces]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre.trim()) {
      setAlerta({
        tipo: 'error',
        texto: 'Por favor, ingresa tu nombre o apodo para registrar tu compromiso.',
      });
      return;
    }

    const nuevaVoz = {
      id: Date.now(),
      nombre: nombre.trim(),
      distrito,
      mensaje: mensaje.trim() || '¡Me comprometo a respetar, defender y honrar nuestras raíces amazónicas sin miedo!',
      likes: 1,
      fecha: 'Justo ahora',
    };

    setVoces([nuevaVoz, ...voces]);
    setCredencialGenerada(true);
    setAlerta({
      tipo: 'exito',
      texto: `¡Gracias, ${nombre.trim()}! Tu compromiso desde ${distrito} fortalece la identidad amazónica en todo Loreto. Tu credencial oficial ha sido emitida.`,
    });

    reproducirGolpeBombo();
  };

  const handleLike = (id) => {
    setVoces((prev) =>
      prev.map((v) => (v.id === id ? { ...v, likes: v.likes + 1 } : v))
    );
  };

  return (
    <section id="alzar-voz" className="seccion voz-seccion" aria-labelledby="voz-title">
      <div className="contenedor-ancho">
        <div className="seccion-header" style={{ color: 'var(--blanco)' }}>
          <span
            className="etiqueta-seccion"
            style={{ background: 'var(--amarillo-sol)', color: 'var(--texto-oscuro)' }}
          >
            Pacto de Identidad Ciudadana
          </span>
          <h2 id="voz-title" style={{ color: 'var(--blanco)' }}>
            ¡Alza tu voz por nuestra cultura!
          </h2>
          <p style={{ color: 'var(--celeste-suave)' }}>
            Súmate al movimiento estudiantil contra la discriminación cultural en Loreto.
            Firma tu compromiso, obtén tu credencial digital de defensor amazónico y comparte tu orgullo.
          </p>
        </div>

        <div className="voz-layout">
          {/* Formulario */}
          <div className="formulario-voz-box">
            <h3>Firma tu Compromiso</h3>
            <p className="intro-form">
              Al registrarte, tu nombre se suma al Muro de Voces Loretanas y se genera tu Credencial Digital.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="campo-form">
                <label htmlFor="nombre-input">Tu Nombre o Apodo: *</label>
                <input
                  type="text"
                  id="nombre-input"
                  placeholder="Ej. Valeria de Belén / Carlos de Punchana"
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (alerta) setAlerta(null);
                  }}
                  required
                />
              </div>

              <div className="campo-form">
                <label htmlFor="distrito-select">Tu Distrito o Comunidad en Loreto:</label>
                <select
                  id="distrito-select"
                  value={distrito}
                  onChange={(e) => setDistrito(e.target.value)}
                >
                  {DISTRITOS_LORETO.map((d, i) => (
                    <option key={i} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div className="compromisos-box">
                <label className="compromiso-label">
                  <input
                    type="checkbox"
                    checked={compromisos.raices}
                    onChange={(e) =>
                      setCompromisos({ ...compromisos, raices: e.target.checked })
                    }
                  />
                  <span>Prometo no avergonzarme de mi acento loretano ni de mis apellidos amazónicos.</span>
                </label>

                <label className="compromiso-label">
                  <input
                    type="checkbox"
                    checked={compromisos.danzas}
                    onChange={(e) =>
                      setCompromisos({ ...compromisos, danzas: e.target.checked })
                    }
                  />
                  <span>Bailaré y respetaré nuestra pandilla, bombo baile y vestimentas típicas.</span>
                </label>

                <label className="compromiso-label">
                  <input
                    type="checkbox"
                    checked={compromisos.solidaridad}
                    onChange={(e) =>
                      setCompromisos({ ...compromisos, solidaridad: e.target.checked })
                    }
                  />
                  <span>Alzaré mi voz y apoyaré a quien sea víctima de burlas o discriminación cultural.</span>
                </label>
              </div>

              <div className="campo-form">
                <label htmlFor="mensaje-input">Tu Mensaje de Orgullo Amazónico (Opcional):</label>
                <textarea
                  id="mensaje-input"
                  rows="3"
                  placeholder="Ej. ¡Me siento orgulloso/a de haber nacido en Loreto porque nuestra selva es vida y cultura viva!"
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                ></textarea>
              </div>

              <button type="submit" className="btn-enviar-voz">
                ¡Sí, alzo mi voz por mi cultura!
              </button>

              {alerta && (
                <div className={`alerta-confirmacion ${alerta.tipo}`} role="alert">
                  {alerta.texto}
                </div>
              )}
            </form>

            {/* Credencial Digital Interactiva generada en vivo */}
            <div className="credencial-preview-wrapper">
              <div className={`credencial-tarjeta ${credencialGenerada ? 'emitida' : ''}`}>
                <div className="credencial-top">
                  <div className="credencial-logo">REGIÓN LORETO</div>
                  <div className="credencial-badge">
                    {credencialGenerada ? 'EMITIDA Y ACTIVA' : 'OFICIAL 2026'}
                  </div>
                </div>
                <div className="credencial-body">
                  <div className="credencial-avatar">
                    {(nombre.trim() || 'OA').slice(0, 2).toUpperCase()}
                  </div>
                  <div className="credencial-datos">
                    <span className="credencial-label">DEFENSOR/A CULTURAL:</span>
                    <strong className="credencial-nombre">
                      {nombre.trim() || 'Tu Nombre Aquí'}
                    </strong>
                    <span className="credencial-distrito">{distrito}</span>
                  </div>
                </div>
                <div className="credencial-footer">
                  <span>Pacto contra la Discriminación • Orgullo Amazónico</span>
                  <div className="sello-dorado">
                    {credencialGenerada ? 'VERIFICADO' : 'SELLADO'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Muro de Voces */}
          <div className="muro-voces-panel">
            <h3>Muro de Voces Loretanas</h3>
            <p className="sub-muro">
              {voces.length} personas han dejado su testimonio de amor por nuestras raíces.
            </p>

            <div className="lista-voces-scroll">
              {voces.map((v) => (
                <article key={v.id} className="tarjeta-voz-item">
                  <div className="tarjeta-voz-cabecera">
                    <strong>{v.nombre}</strong>
                    <span className="tag-distrito">{v.distrito}</span>
                  </div>
                  <p>{v.mensaje}</p>
                  <div className="tarjeta-voz-pie">
                    <button
                      className="btn-aplaudir"
                      onClick={() => handleLike(v.id)}
                      title="Dar me enorgullece"
                    >
                      Me llena de orgullo ({v.likes})
                    </button>
                    <span className="fecha-voz">{v.fecha}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
