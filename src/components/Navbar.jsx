import { useState } from 'react';
import { detenerRitmoBombo, iniciarLluviaSelva, detenerLluviaSelva } from '../utils/sonidoAmazonico';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [audioActivo, setAudioActivo] = useState(false);

  const toggleAudioAmbiente = () => {
    if (!audioActivo) {
      iniciarLluviaSelva();
      setAudioActivo(true);
    } else {
      detenerLluviaSelva();
      detenerRitmoBombo();
      setAudioActivo(false);
    }
  };

  return (
    <header className="navbar" role="banner">
      <a href="#inicio" className="logo">
        <img src="/logo.png" alt="Orgullo Amazónico logo" className="logo-img" />
        <span>Orgullo Amazónico</span>
      </a>

      {/* Control sonoro interactivo de ambiente */}
      <button
        className={`btn-sonido-ambiente ${audioActivo ? 'activo' : ''}`}
        onClick={toggleAudioAmbiente}
        title={audioActivo ? 'Detener sonido de lluvia' : 'Escuchar lluvia en la selva (Web Audio)'}
      >
        <span>{audioActivo ? '🌧️' : '🔊'}</span>
        <span className="texto-sonido">{audioActivo ? 'Lluvia activa' : 'Sonido Selva'}</span>
      </button>

      <button
        className="menu-toggle"
        aria-label="Abrir menú"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        {menuAbierto ? '✕' : '☰'}
      </button>

      <nav aria-label="Navegación principal">
        <ul className={`nav-links ${menuAbierto ? 'abierto' : ''}`}>
          <li>
            <a href="#problematica" onClick={() => setMenuAbierto(false)}>
              Realidad
            </a>
          </li>
          <li>
            <a href="#riqueza" onClick={() => setMenuAbierto(false)}>
              Cultura
            </a>
          </li>
          <li>
            <a href="#glosario" onClick={() => setMenuAbierto(false)}>
              Glosario
            </a>
          </li>
          <li>
            <a href="#quiz" onClick={() => setMenuAbierto(false)}>
              Preguntas
            </a>
          </li>
          <li>
            <a href="#animo" onClick={() => setMenuAbierto(false)}>
              Tu Ánimo
            </a>
          </li>
          <li>
            <a
              href="#alzar-voz"
              className="btn-nav-destacado"
              onClick={() => setMenuAbierto(false)}
            >
              ¡Alza tu Voz!
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
