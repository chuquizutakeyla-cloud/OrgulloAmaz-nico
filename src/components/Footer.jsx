export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-contenido">
        <div className="footer-brand">
          <h4>🌿🌊 Orgullo Amazónico</h4>
          <p>
            Plataforma interactiva estudiantil de Loreto, Perú. Creada para revalorar nuestras raíces,
            defender las lenguas originarias Kukama e Ikitu, rescatar nuestras danzas y vestimentas,
            y construir una Amazonía libre de discriminación.
          </p>
        </div>

        <div className="footer-col">
          <h5>Navegación</h5>
          <ul>
            <li><a href="#problematica">Problemática & Casos</a></li>
            <li><a href="#riqueza">Riqueza Cultural</a></li>
            <li><a href="#glosario">Glosario Loretano</a></li>
            <li><a href="#quiz">Quiz de Identidad</a></li>
            <li><a href="#animo">Tu Estado de Ánimo</a></li>
            <li><a href="#alzar-voz">¡Alza tu Voz!</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Saberes & Raíces</h5>
          <ul>
            <li><a href="#problematica">Pueblo Kukama Kukamiria</a></li>
            <li><a href="#problematica">Pueblo Ancestral Ikitu</a></li>
            <li><a href="#riqueza">La Pandilla & Bombo Baile</a></li>
            <li><a href="#alzar-voz">Muro Comunitario</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Orgullo Amazónico • Taller Integrador Maynas, Loreto • ¡Nuestras raíces viven con dignidad!</p>
      </div>
    </footer>
  );
}

