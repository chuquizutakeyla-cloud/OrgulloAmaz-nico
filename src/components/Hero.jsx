export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-card">
        <div className="hero-pill">
          <span aria-hidden="true">🌿</span> Loreto • Amazonía Viva
        </div>
        <h1 id="hero-title">¡Nuestras raíces brillan como el río y la selva!</h1>
        <p>
          En Loreto no debemos sentir vergüenza de nuestra música, nuestra vestimenta ni nuestro dejo.
          Es hora de dejar el miedo atrás, erradicar la discriminación en colegios y calles, y celebrar
          con orgullo la grandeza de nuestros pueblos originarios.
        </p>
        <div className="hero-actions">
          <a href="#quiz" className="btn-cta-primario">
            🎯 Participa en el Quiz de Identidad
          </a>
          <a href="#problematica" className="btn-cta-secundario">
            📖 Conoce los Casos Reales
          </a>
          <a href="#glosario" className="btn-cta-terciario">
            🗣️ Habla Loretano
          </a>
        </div>
      </div>
    </section>
  );
}

