import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Problematica from './components/Problematica';
import RiquezaCultural from './components/RiquezaCultural';
import GlosarioLoretano from './components/GlosarioLoretano';
import Quiz from './components/Quiz';
import EstadoAnimo from './components/EstadoAnimo';
import AlzaTuVoz from './components/AlzaTuVoz';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      {/* 1. Barra de Navegación con audio ambiental */}
      <Navbar />

      {/* 2. Portada Hero ("Loreto • Amazonía Viva") */}
      <Hero />

      {/* Estadísticas de Identidad */}
      <Stats />

      <main>
        {/* 3. Problemática y Casos Reales (Kukama, Ikitu, acento, servicios, modas) */}
        <Problematica />

        {/* 4. Riqueza Cultural y Laboratorio Sonoro de la Selva */}
        <RiquezaCultural />

        {/* 5. Glosario Loretano con Buscador Interactivo */}
        <GlosarioLoretano />

        {/* 6. Zona de Preguntas (Quiz con puntaje e interactividad) */}
        <Quiz />

        {/* 7. Estado de Ánimo Cultural con retos diarios */}
        <EstadoAnimo />

        {/* 8. Alza tu Voz: Formulario, Credencial Digital y Muro de Firmas */}
        <AlzaTuVoz />
      </main>

      {/* 9. Pie de Página */}
      <Footer />
    </div>
  );
}
