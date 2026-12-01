// =========================================================
// DATOS ESTRUCTURADOS DE LA APLICACIÓN "ORGULLO AMAZÓNICO"
// =========================================================

export const ESTADISTICAS_LORETO = [
  { id: 1, valor: '32+', titulo: 'Pueblos Originarios', desc: 'Etnias vivas en nuestra Amazonía', icono: '👥' },
  { id: 2, valor: '28+', titulo: 'Lenguas Ancestrales', desc: 'Idiomas con sabiduría milenaria', icono: '🗣️' },
  { id: 3, valor: '8', titulo: 'Provincias Unidas', desc: 'Maynas, Alto Amazonas, Loreto, Requena, Ucayali, Mariscal Ramón Castilla, Requena y Datem del Marañón', icono: '🌊' },
  { id: 4, valor: '100%', titulo: 'Orgullo por lo Nuestro', desc: 'Cero vergüenza por nuestras raíces', icono: '✨' },
];

export const CASOS_REALES = [
  {
    id: 1,
    categoria: 'lenguas',
    tag: 'Lenguas en Peligro',
    tagClase: 'tag-critico',
    titulo: 'El rescate urgente del Kukama Kukamiria',
    lugar: 'Nauta • Río Marañón',
    icono: '🗣️',
    resumen: 'Sabias y jóvenes se unen para evitar que su lengua materna sea silenciada por el prejuicio escolar.',
    descripcion:
      'Durante décadas, en las escuelas ribereñas se castigaba a los niños que hablaban Kukama diciéndoles que "así no progresarían". Los abuelos dejaron de enseñarlo a sus hijos por protegerlos de la discriminación. Hoy, en Nauta, un grupo de maestras y jóvenes revirtieron esta historia creando escuelas vivas de hip-hop y programas de radio en Kukama para que los niños canten su idioma con la cabeza en alto.',
    testimonio:
      '«Nos decían que hablar Kukama era de atrasados. Hoy nuestros nietos rapean en Kukama y enseñan al Perú que nuestra lengua es vida.»',
    autor: '— Maestra y sabia comunitaria de Nauta',
    accion: 'Apoyar los talleres bilingües y escuchar música originaria en radios locales.',
  },
  {
    id: 2,
    categoria: 'lenguas',
    tag: 'Identidad Originaria',
    tagClase: 'tag-critico',
    titulo: 'La resistencia heroica del pueblo Ikitu',
    lugar: 'San Antonio de Pintuyacu • Río Nanay',
    icono: '🌱',
    resumen: 'El idioma que dio nombre a Iquitos llegó a tener solo 25 hablantes y hoy revive.',
    descripcion:
      'Aunque la capital regional lleva con orgullo el nombre de Iquitos, la lengua Ikitu estuvo a punto de extinguirse con menos de 25 ancianos hablantes en San Antonio de Pintuyacu. Con apoyo de lingüistas y jóvenes que decidieron romper el miedo al qué dirán citadino, fundaron escuelas de inmersión donde los niños aprenden a nombrar los peces, las plantas y los cantos en Ikitu.',
    testimonio:
      '«Iquitos lleva nuestro nombre, pero en la ciudad muchos nos ignoran. Recuperar la lengua de nuestros ancestros es recuperar el respeto que merecemos.»',
    autor: '— Joven comunero y promotor cultural Ikitu',
    accion: 'Visibilizar la historia de los Ikitu en los colegios de Maynas.',
  },
  {
    id: 3,
    categoria: 'acento',
    tag: 'Discriminación Social',
    tagClase: 'tag-social',
    titulo: 'Vergüenza del dejo y de los apellidos amazónicos',
    lugar: 'Iquitos Urbano y Migración a la Costa',
    icono: '😔',
    resumen: 'Jóvenes que modifican su hablar o esconden su apellido para no ser blanco de burlas.',
    descripcion:
      'En academias, universidades y centros laborales, muchos jóvenes loretanos apagan su entonación cálida o intentan ocultar apellidos como Murayari, Ahuanari, Yumbato, Curitima, Canayo o Manihuari. El temor a ser tildados despectivamente de "chunchos", "salvajes" o de "hablar cantando" genera una dolorosa renuncia forzada a la identidad propia.',
    testimonio:
      '«En el instituto en Lima me daba vergüenza hablar porque todos se reían de mi acento charapa. Tuve que darme cuenta de que mi entonación refleja la alegría y la musicalidad de los ríos.»',
    autor: '— Estudiante loretana de 19 años',
    accion: 'Hablar con naturalidad y frenar a quien se burle del acento o apellidos de otro.',
  },
  {
    id: 4,
    categoria: 'servicios',
    tag: 'Servicios Públicos',
    tagClase: 'tag-critico',
    titulo: 'Maltrato a comunidades en postas y oficinas',
    lugar: 'Iquitos, Requena y Yurimaguas',
    icono: '🏛️',
    resumen: 'Pobladores indígenas que viajan días en bote sufren demoras y miradas de desprecio.',
    descripcion:
      'Familias que bajan desde cuencas lejanas (como el río Ucayali, Pastaza o Tigre) llegan a hospitales y entidades públicas buscando atención médica o trámites de identidad. Al llevar su vestimenta tradicional o dudar frente a formularios en español técnico, reciben con frecuencia tratos indiferentes, burlas entre empleados o demoras injustificadas.',
    testimonio:
      '«Viajamos dos días en peque-peque con mi hijo enfermo. En la posta nos atendieron al último porque no entendíamos bien los términos de los papeles.»',
    autor: '— Padre de familia ribereño',
    accion: 'Exigir traductores interculturales y trato digno para toda persona sin importar su procedencia.',
  },
  {
    id: 5,
    categoria: 'costumbres',
    tag: 'Pérdida de Tradiciones',
    tagClase: 'tag-social',
    titulo: 'Ropa típica y música guardadas por el "qué dirán"',
    lugar: 'Toda la región Loreto',
    icono: '👘',
    resumen: 'Jóvenes que dejan la pandilla y el bombo baile por temor a parecer "anticuados".',
    descripcion:
      'Cada vez en más celebraciones patronales y juveniles se relega la pandilla loretana, el bombo baile y los trajes de fibras naturales por imitar modas extranjeras. Muchos jóvenes confiesan que les gustaría vestir accesorios de chambira o bailar huayruros, pero temen que sus amigos los llamen "pueblerinos" o "chacareros".',
    testimonio:
      '«Bailar una pandilla alrededor de la humisha es la mayor fiesta comunitaria que tenemos. No debemos cambiarla por ninguna moda foránea.»',
    autor: '— Integrante de elenco de danzas de Belén',
    accion: 'Promover ferias juveniles de arte amazónico y festivales de música típica en los colegios.',
  },
];

export const RIQUEZA_CULTURAL = [
  {
    id: 'musica',
    nombre: '🎵 Música y Danzas',
    titulo: 'El Latido Comunitario del Bombo y la Quena',
    descripcion:
      'Nuestras danzas amazónicas expresan gratitud a los seres del agua y del monte, y celebran la alegría de vivir en comunidad sin distinciones.',
    elementos: [
      { nombre: 'La Pandilla Loretana', detalle: 'Baile colectivo en círculo que celebra la hermandad y derriba barreras sociales alrededor de la humisha.' },
      { nombre: 'El Changanacuy', detalle: 'Danza de agilidad y destreza al compás del bombo baile, donde se cruzan las piernas con picardía y risas.' },
      { nombre: 'Danza de la Anaconda', detalle: 'Homenaje ceremonial a la serpiente cósmica protectora de los ríos y de los recursos de la selva.' },
      { nombre: 'Ícaros Ancestrales', detalle: 'Melodías vocales sagradas de sanación, transmitidas por maestros curanderos para armonizar la energía.' },
    ],
    iconoVisual: '🥁',
    frase: '«Cuando suena el bombo baile en Loreto, ningún pie se queda quieto y el río parece danzar con nosotros.»',
  },
  {
    id: 'arte',
    nombre: '🎨 Vestimenta y Arte',
    titulo: 'Sabiduría Cósmica en Fibras y Tintes Naturales',
    descripcion:
      'La indumentaria tradicional de Loreto no es un disfraz folclórico: es un libro abierto donde cada dibujo representa una historia espiritual.',
    elementos: [
      { nombre: 'Fibra de Chambira', detalle: 'Extraída de la palmera de chambira, hilada a mano y tejida para hamacas, bolsos (shicras) y vestidos resistentes.' },
      { nombre: 'Corteza de Llanchama', detalle: 'Tejido vegetal obtenido del árbol del mismo nombre, suave y flexible, usado milenariamente en túnicas ceremoniales.' },
      { nombre: 'Geometría Sagrada Kené', detalle: 'Patrones ancestrales inspirados en la piel de la anaconda y en las visiones de plantas maestras que trazan caminos de energía.' },
      { nombre: 'Tintes Vegetales', detalle: 'Colores puros extraídos de la naturaleza: negro del huito, rojo encendido del achiote y amarillos de cortezas.' },
    ],
    iconoVisual: '🧵',
    frase: '«Cada trazo en nuestra ropa típica es una palabra que nuestros ancestros dejaron escrita para que no olvidemos quiénes somos.»',
  },
  {
    id: 'lenguas',
    nombre: '🗣️ Lenguas y Saberes',
    titulo: 'El Eco Milenario de Nuestras Cuencas',
    descripcion:
      'En Loreto conviven más de 28 lenguas indígenas y una variedad de castellano amazónico rica en metáforas, calidez y sabiduría botánica.',
    elementos: [
      { nombre: 'Familias Lingüísticas', detalle: 'Kukama-Kukamiria, Ikitu, Kichwa, Shipibo-Konibo, Tikuna, Bora, Maijuna, Shawi, Matsés y Huitoto.' },
      { nombre: 'Medicina Tradicional', detalle: 'Comprensión profunda de más de 3000 plantas medicinales: uña de gato, sangre de grado, ayahuasca y ojé.' },
      { nombre: 'Mitología y Cuidado Ecológico', detalle: 'Historias del Chullachaqui, la Sirena y la Yacumama que enseñan a no sobreexplotar la fauna ni la pesca.' },
      { nombre: 'Nuestro Habla Dulce', detalle: 'Modismos llenos de ternura y expresividad: "¡gua!", "diablo", "huambrillo", "churito" y "agüita de coco".' },
    ],
    iconoVisual: '🌿',
    frase: '«Una lengua que muere es una biblioteca entera de medicina, leyendas y poesía amazónica que desaparece del mundo.»',
  },
];

export const GLOSARIO_LORETANO = [
  { palabra: 'Huambrillo / Huambrilla', tipo: 'Sustantivo', significado: 'Niño, niña o jovencito.', ejemplo: 'Ese huambrillo baila muy bien la pandilla.', valor: 'Palabra de cariño que une a las familias en Loreto.' },
  { palabra: '¡Gua!', tipo: 'Interjección', significado: 'Expresión de sorpresa, asombro o alegría espontánea.', ejemplo: '¡Gua! ¡Qué grande que está creciendo el río Amazonas!', valor: 'Transmite la emoción genuina del loretano.' },
  { palabra: 'Churito / Churita', tipo: 'Adjetivo', significado: 'Persona bonita, simpática, elegante o atractiva.', ejemplo: 'Te ves bien churita con tu blusa de flores amazónicas.', valor: 'Refleja la calidez y el aprecio en el trato diario.' },
  { palabra: 'Changar', tipo: 'Verbo', significado: 'Cruzar o trabar las piernas jugando o bailando.', ejemplo: 'En el changanacuy hay que saber changar con agilidad.', valor: 'Término festivo de nuestras danzas populares.' },
  { palabra: 'Humisha', tipo: 'Sustantivo', significado: 'Palmera o árbol adornado con regalos para la fiesta de San Juan que se tumba bailando.', ejemplo: 'Todos bailaron alegremente alrededor de la humisha.', valor: 'Símbolo supremo de generosidad y fiesta comunitaria.' },
  { palabra: 'Avispa', tipo: 'Adjetivo', significado: 'Persona despierta, rápida, inteligente y atenta.', ejemplo: 'Ese chico es bien avispa para aprender las danzas.', valor: 'Valora la vivacidad de nuestra juventud.' },
  { palabra: 'Bufeo Colorado', tipo: 'Sustantivo', significado: 'Delfín rosado del río Amazonas, protagonista de hermosas leyendas mágicas.', ejemplo: 'Vimos al bufeo saltar en la desembocadura del Nanay.', valor: 'Guardián mitológico de las aguas amazónicas.' },
  { palabra: 'Shicra', tipo: 'Sustantivo', significado: 'Bolso o cartera tejida a mano con resistente fibra de chambira.', ejemplo: 'Mi abuela me tejió una shicra con tintes de achiote.', valor: 'Arte utilitario transmitido de madres a hijas.' },
];

export const PREGUNTAS_QUIZ = [
  {
    id: 1,
    pregunta: 'Si en el colegio, universidad o trabajo alguien se burla de tu acento loretano o de tus apellidos indígenas, ¿cuál es la mejor actitud?',
    opciones: [
      { texto: 'A) Quedarme callado y forzar un acento neutro para encajar con los demás.', correcta: false },
      { texto: 'B) Sentirme orgulloso, explicar el valor histórico de mi cultura y exigir respeto.', correcta: true },
      { texto: 'C) Responder con insultos o burlarme también de la otra persona.', correcta: false },
    ],
    explicacion: '¡Excelente! Nuestro dejo loretano y nuestros apellidos son símbolos de siglos de historia en la selva. Cambiarlos por presión solo alimenta el prejuicio.',
  },
  {
    id: 2,
    pregunta: '¿Por qué es fundamental rescatar y revitalizar lenguas como el Kukama Kukamiria y el Ikitu en Loreto?',
    opciones: [
      { texto: 'A) Porque en cada lengua originaria habita una forma única de entender la salud, la botánica y el mundo.', correcta: true },
      { texto: 'B) Solo para guardarlas en museos y libros antiguos sin que nadie las hable.', correcta: false },
      { texto: 'C) No es importante, ya que hoy en día solo hace falta hablar inglés y castellano.', correcta: false },
    ],
    explicacion: '¡Exacto! Cuando una lengua indígena se apaga, desaparecen para siempre saberes sobre plantas medicinales, cantos y visiones del mundo que no existen en ningún otro idioma.',
  },
  {
    id: 3,
    pregunta: '¿Es malo que a un joven loretano le guste el pop, reggaetón o la moda internacional?',
    opciones: [
      { texto: 'A) Sí, debemos rechazar de manera tajante todo lo que provenga de afuera.', correcta: false },
      { texto: 'B) No es malo, siempre que no olvidemos ni nos avergoncemos de nuestras propias danzas y raíces.', correcta: true },
      { texto: 'C) Sí, porque consumir cosas del extranjero te quita automáticamente la identidad loretana.', correcta: false },
    ],
    explicacion: '¡Muy bien! Una identidad segura de sí misma dialoga con el mundo entero: podemos bailar ritmos globales sin renegar jamás de nuestra pandilla ni de nuestra gastronomía.',
  },
  {
    id: 4,
    pregunta: '¿Cómo podemos los jóvenes amazónicos ayudar a que nuestras costumbres no desaparezcan frente al "qué dirán"?',
    opciones: [
      { texto: 'A) Dejando que solo los ancianos participen en fiestas patronales y danzas.', correcta: false },
      { texto: 'B) Compartiendo videos, arte, vestimentas y saberes en redes sociales con dignidad y alegría.', correcta: true },
      { texto: 'C) Escondiendo nuestra ropa típica en el armario para evitar comentarios ajenos.', correcta: false },
    ],
    explicacion: '¡Así se habla! Las redes sociales son la ventana perfecta para viralizar la belleza de Loreto y demostrar que nuestras tradiciones están más vivas y modernas que nunca.',
  },
];

export const EMOCIONES_DATA = [
  {
    id: 'orgulloso',
    emoji: '🤩',
    label: '¡Muy orgulloso/a!',
    titulo: '¡Tu orgullo enciende el corazón de nuestra Amazonía!',
    mensaje: 'Es inspirador que ames la tierra donde naciste. Tu seguridad ayuda a que otros jóvenes pierdan el miedo al qué dirán. Sigue bailando nuestra pandilla y defendiendo nuestra historia.',
    reto: '💡 Reto del día: Comparte hoy en tus redes o con un amigo una palabra o dato curioso de Loreto con el hashtag #OrgulloAmazonico.',
    frase: '«La selva florece cuando sus hijos la llevan en el pecho con orgullo.»',
  },
  {
    id: 'timido',
    emoji: '😳',
    label: 'Con timidez o vergüenza',
    titulo: 'No estás solo/a: desaprender el miedo al rechazo toma tiempo',
    mensaje: 'A veces la presión social nos hace pensar que lo de afuera es "superior". Pero tu acento dulce, tus rasgos y tu tierra encierran la fuerza del río más caudaloso del mundo. No apagues tu luz por nadie.',
    reto: '💡 Reto del día: Pronuncia hoy tus palabras loretanas naturales en una conversación sin disculparte.',
    frase: '«Nadie puede hacerte sentir inferior sin tu consentimiento.»',
  },
  {
    id: 'dolido',
    emoji: '😢',
    label: 'Dolido/a por las burlas',
    titulo: 'Tu dolor es real, pero tu dignidad es inquebrantable',
    mensaje: 'Si alguien se burló de tu origen, recuerda que quien discrimina lo hace desde su propia ignorancia. El problema jamás ha sido tu cultura ni de dónde vienes. Tienes una comunidad entera que te abraza y respalda.',
    reto: '💡 Reto del día: Escucha una canción amazónica tradicional o de cumbia loretana y siente la fuerza que late en tus venas.',
    frase: '«Nuestras raíces son más profundas que las burlas pasajeras.»',
  },
  {
    id: 'luchador',
    emoji: '🔥',
    label: 'Con ganas de aprender y defender',
    titulo: '¡Esa es la valentía que Loreto necesita hoy!',
    mensaje: 'La cultura no se defiende con discursos lejanos, sino conociéndola, investigando el Kukama, el Ikitu, nuestras plantas y la historia de nuestros pueblos. Tu curiosidad es el escudo protector de nuestra Amazonía.',
    reto: '💡 Reto del día: Pregúntale a un abuelo o familiar mayor sobre el significado de un apellido o costumbre antigua.',
    frase: '«Un joven que conoce sus raíces es un pueblo que jamás será sometido.»',
  },
];

export const DISTRITOS_LORETO = [
  'Iquitos Centro (Maynas)',
  'Belén (Maynas)',
  'Punchana (Maynas)',
  'San Juan Bautista (Maynas)',
  'Nauta (Río Marañón / Loreto)',
  'San Antonio de Pintuyacu (Nanay / Maynas)',
  'Yurimaguas (Alto Amazonas)',
  'Requena (Río Ucayali)',
  'Contamana (Ucayali)',
  'Caballococha (Mariscal Ramón Castilla)',
  'San Lorenzo (Datem del Marañón)',
  'Comunidad Nativa Kukama',
  'Comunidad Nativa Ikitu',
  'Otra Comunidad Amazónica',
];

