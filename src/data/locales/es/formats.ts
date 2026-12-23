import type { FormatsOverlay } from '../overlayTypes';

/**
 * Format-Overlay es (#32): vollstaendige spanische Fachtexte fuer alle
 * 37 Formate des deutschen Kanon-Katalogs.
 */
export const formatsOverlay: FormatsOverlay = {
  rede: {
    title: 'Escribir un discurso',
    shortDescription:
      'El alumnado redacta un discurso adaptado a la situación y al destinatario (p. ej., discurso parlamentario, judicial, festivo o de apertura), lo apoya en argumentos disciplinarios y lo pronuncia libremente.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Redacta un discurso sobre {T} para un público concreto (p. ej., la asamblea escolar, el ayuntamiento o el parlamento juvenil). Apoya tu posición en al menos tres argumentos respaldados por contenidos de la asignatura, emplea recursos retóricos de forma deliberada y pronuncia el discurso libremente apoyándote en fichas de palabras clave.',
    taskSie:
      'Redacte un discurso sobre {T} para un público concreto (p. ej., el ayuntamiento, un congreso especializado o un debate parlamentario). Apoye su posición en al menos tres argumentos respaldados por contenidos de la asignatura, emplee recursos retóricos de forma deliberada y pronuncie el discurso libremente apoyándose en fichas de palabras clave.',
    variants:
      'Parejas de discursos a favor y en contra; discurso histórico de rol desde una perspectiva documental; opcionalmente grabación en vídeo en lugar de presentación en vivo; la IA, como máximo, para retroalimentación guiada por criterios sobre el borrador propio.',
    steps: [
      'Aclarar en común el motivo del discurso, el rol, el público objetivo y los criterios de evaluación.',
      'Investigar argumentos y pruebas de contenido y recopilar posibles contraargumentos.',
      'Elaborar el manuscrito del discurso con entrada, estructura argumental, recursos retóricos y apelación final.',
      'Recoger retroalimentación entre pares en grupos pequeños y condensar el manuscrito en fichas de palabras clave.',
      'Pronunciar el discurso en vivo (o grabarlo) y responder en una breve conversación a una pregunta del público.',
    ],
    example:
      'Política y Economía / Alemán, curso 9: discurso de tres minutos ante el parlamento municipal ficticio sobre la remodelación del centro; se entregan el borrador del discurso, la lista de fuentes y la nota de revisión; se evalúan el manuscrito y la presentación libre.',
    subjectHints: {
      de: 'Alemán: gestiona un discurso político o literario y reflexiona sobre las estrategias retóricas.',
      fs: 'Lenguas extranjeras: persuasive speech (p. ej., debate club / UN Youth Assembly) en la lengua meta.',
      gesch: 'Historia: discurso histórico de decisión basado en fuentes (con clasificación crítica).',
      pol: 'Política: discurso de moción en el parlamento municipal o juvenil.',
      pw: 'Política y Economía: declaración en una audiencia pública.',
      we: 'Religión / Valores y Normas: discurso de apertura ético sobre un dilema social.',
    },
    tools: [
      'fichas de palabras clave (analógico)',
      'procesador de textos',
      'grabación opcional de audio o vídeo para la autoevaluación',
    ],
    productCriteria: [
      'Corrección disciplinar y solidez de los argumentos',
      'Relación clara con el destinatario y la situación',
      'Estructura coherente y uso eficaz de los recursos retóricos',
      'Presentación libre y cercana con una entonación adecuada',
      'Reacción segura ante una pregunta de seguimiento',
    ],
    fbgCustomCriteria: [
      { id: 'pic_rede_adressatenbezug', label: 'relación clara con el destinatario y la situación' },
      { id: 'pic_rede_argumente', label: 'argumentos y pruebas sólidas desde el punto de vista disciplinar' },
      { id: 'pic_rede_vortrag', label: 'presentación coherente y libre apoyada en fichas de palabras clave' },
    ],
  },
  kip: {
    title: 'Diálogos ficticios con una persona de IA',
    shortDescription:
      'El alumnado lleva a cabo una entrevista disciplinar preparada con una persona de IA (posición histórica, personaje literario o experticia del área) y contrasta las respuestas de la IA de forma crítica con las fuentes.',
    mediaCompetence: 'Analizar y reflexionar',
    taskDu:
      'Prepara al menos cinco preguntas guía de profundización sobre {T} y realiza una entrevista con una persona de IA definida. Comprueba después cada respuesta de la IA con fuentes disciplinares fiables, marca al menos dos simplificaciones, anacronismos o errores y corrígelos de forma fundamentada.',
    taskSie:
      'Prepare al menos cinco preguntas guía de profundización sobre {T} y realice una entrevista con una persona de IA definida. Compruebe después cada respuesta de la IA con fuentes disciplinares fiables, marque al menos dos simplificaciones, anacronismos o errores y corríjalos de forma fundamentada.',
    variants:
      'El prompt de rol lo proporciona el docente o lo construye el propio alumnado a partir de fuentes; conversación final de evaluación de tres minutos.',
    steps: [
      'Elaborar el trasfondo disciplinar y aclarar los criterios de buenas preguntas guía y de crítica de fuentes.',
      'Revisar el prompt de rol (o diseñarlo a partir de fuentes disciplinares) y formular cinco preguntas de entrevista precisas.',
      'Mantener el diálogo con el sistema escolar de IA conforme a la protección de datos y profundizar con preguntas específicas.',
      'Exportar el protocolo del chat y contrastar cada afirmación, frase por frase, con el libro de texto, fuentes o literatura especializada.',
      'Redactar un comentario de verificación de hechos así como una reflexión sobre los puntos ciegos y los sesgos del modelo de lenguaje.',
    ],
    example:
      'Historia, curso 9 (industrialización): entrevista con un propietario de fábrica simulado por la IA hacia 1870; el alumnado descubre, con textos de fuentes auténticas, dónde el modelo de lenguaje emplea anacrónicamente conceptos actuales de derecho laboral.',
    subjectHints: {
      de: 'Alemán: interroga a un personaje secundario literario sobre los motivos y las lagunas de una novela y documenta tus respuestas con el texto.',
      fs: 'Lenguas extranjeras: realiza una entrevista en la lengua meta y analiza los estereotipos culturales de la IA.',
      gesch: 'Historia: simula perspectivas de época y demuestra anacronismos mediante la crítica de fuentes.',
      nw: 'Ciencias naturales: interroga a investigadores históricos (p. ej., Bohr, Curie) sobre sus modelos y sus límites.',
      we: 'Religión / Valores y Normas: contrasta posiciones filosóficas (p. ej., Kant frente al utilitarismo) en un caso concreto.',
    },
    tools: [
      'acceso escolar a la IA conforme a la protección de datos (sin nombres reales del alumnado)',
      'procesador de textos con función de comentarios',
      'fuentes y literatura especializada',
    ],
    productCriteria: [
      'Profundidad y precisión de las preguntas guía',
      'Contraste de fuentes minucioso y acierto al descubrir imprecisiones de la IA',
      'Documentación comprensible de los prompts y del historial del chat',
      'Valoración reflexionada de las posibilidades y los límites de la simulación con IA',
    ],
    sisterAppNote: 'Ayuda a preparar de forma estructurada las guías de entrevista.',
    didacticWarning:
      'No introducir datos personales. Las personas de IA ofrecen enunciados probabilísticos, no fuentes históricas originales: la verificación de hechos es la verdadera prueba de rendimiento.',
  },
  fig: {
    title: 'Generación de personajes literarios y testigos ficticios con IA',
    shortDescription:
      'A partir de textos primarios o fuentes analizados, el alumnado reconstruye un personaje literario o una figura social histórica tipificada, lo realiza con medios audiovisuales y documenta cada decisión de diseño.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Elabora con los textos y las fuentes sobre {T} un perfil preciso del personaje. Escribe un monólogo interior o un texto desde su perspectiva, genera una imagen adecuada del personaje (opcionalmente con el monólogo locutado) y documenta en un comentario de fuentes cada detalle de contenido y de diseño visual.',
    taskSie:
      'Elabore con los textos y las fuentes sobre {T} un perfil preciso del personaje. Redacte un monólogo interior o un texto desde su perspectiva, genere una imagen adecuada del personaje (opcionalmente con el monólogo locutado) y documente en un comentario de fuentes cada detalle de contenido y de diseño visual.',
    variants:
      'También realizable sin animación de vídeo: retrato generado con IA con una pista de audio propia locutada y comparación crítica entre imagen y fuentes (¿qué ha representado el generador de imágenes de forma errónea o estereotipada?).',
    steps: [
      'Analizar los textos primarios o las fuentes históricas y documentar los rasgos (lenguaje, vestimenta, espacio, conflicto, actitud) con citas de respaldo.',
      'Redactar el monólogo de forma autónoma y contrastarlo en la revisión entre pares con el texto o las fuentes.',
      'Desarrollar el prompt de imagen de forma fundamentada, generar la imagen del personaje y registrar los errores de la IA (anacronismos, clichés).',
      'Locutar el monólogo con la propia voz o fusionar los medios y etiquetar claramente el resultado como reconstrucción sintética.',
      'Presentar el producto con su aparato de citas y la reflexión ética sobre las fuentes.',
    ],
    example:
      'Alemán, curso 10 (drama burgués): monólogo de un personaje secundario a partir de un pasaje clave; en el dossier acompañante se contrastan el prompt de imagen, el rechazo de las imágenes erróneas de la IA y las citas del texto.',
    subjectHints: {
      de: 'Alemán: traduce la caracterización del personaje literario a un prompt de imagen, un monólogo y citas textuales.',
      fs: 'Lenguas extranjeras: monólogo de personaje sobre una lectura con comentario justificativo en la lengua meta.',
      gesch: 'Historia: reconstruye una figura social tipificada (p. ej., oficial artesano de 1848) y deconstruye las imágenes históricas generadas por la IA.',
      ku: 'Arte: traduce los rasgos pictóricos de la época a prompts y analiza las desviaciones de la IA de imágenes.',
    },
    tools: [
      'procesador de textos',
      'generador de imágenes conforme a la protección de datos',
      'grabación de audio (se prefiere la voz propia)',
    ],
    productCriteria: [
      'Fidelidad al texto y a las fuentes de todos los detalles del personaje (aparato de citas)',
      'Profundidad de la toma de perspectiva en el monólogo propio',
      'Desarrollo fundamentado del prompt y análisis crítico de los errores de representación de la IA',
      'Etiquetado transparente como producto de aprendizaje sintético',
    ],
    didacticWarning:
      'Tener en cuenta la ética de las fuentes: no animar como deepfakes de IA a víctimas reales del nacionalsocialismo ni a personas perseguidas en la actualidad. Los medios sintéticos deben etiquetarse visiblemente como reconstrucción con IA.',
  },
  kis: {
    title: 'Declaración de posición con apoyo de la IA sobre un tema',
    shortDescription:
      'El alumnado elabora una declaración argumentativa bien fundamentada, utiliza la IA de forma deliberada como generadora de ideas o contraargumentos y documenta sus propias decisiones de ponderación.',
    mediaCompetence: 'Analizar y reflexionar',
    taskDu:
      'Redacta una declaración fundamentada sobre una cuestión polémica de {T}. Utiliza la herramienta de IA autorizada para recopilar argumentos o posiciones contrarias, comprueba su solidez con los materiales de la asignatura y documenta en el protocolo de decisiones qué impulsos de la IA adoptaste, transformaste o descartaste, y por qué.',
    taskSie:
      'Redacte una declaración fundamentada sobre una cuestión polémica de {T}. Utilice la herramienta de IA autorizada para recopilar argumentos o posiciones contrarias, compruebe su solidez con materiales disciplinares y documente en el protocolo de decisiones qué impulsos de la IA adoptó, transformó o descartó, y por qué.',
    variants:
      'En dos fases y en presencia: primero un borrador propio sin IA (15 min), después una fase de contraste con la IA (20 min) y la redacción final autónoma con un ejemplo local.',
    steps: [
      'Analizar la cuestión polémica y esbozar antes la propia posición inicial.',
      'Preguntar a la IA de forma dirigida por contraargumentos, puntos ciegos o variantes de estructura.',
      'Comprobar factualmente las propuestas de la IA y enriquecerlas con referencias concretas de la clase o del contexto local.',
      'Redactar la declaración de forma autónoma (sin copiar párrafos de la IA sin comentario).',
      'Cumplimentar un breve protocolo de decisiones: prompts utilizados, afirmaciones de la IA descartadas y fundamentación del propio juicio.',
    ],
    example:
      'Política y Economía, curso 10 («¿Derecho de voto desde los 16 años en las elecciones municipales y regionales?»): tras un esbozo propio de tesis, el alumnado genera tres contraargumentos, los refuta o los pondera con datos de la clase y documenta su selección.',
    subjectHints: {
      de: 'Alemán: argumentación apoyada en materiales con un paso documentado de contralectura mediante IA.',
      fs: 'Lenguas extranjeras: comment / opinion essay: filtrar críticamente las propuestas de vocabulario y argumentos de la IA.',
      pol: 'Política / Política y Economía: sopesar proyectos de ley controvertidos y añadir ejemplos locales.',
      gesch: 'Historia: afinar el juicio histórico fáctico y de valor frente a los resúmenes generalistas de la IA.',
      we: 'Religión / Valores y Normas: formación del juicio ético con cambios de perspectiva verificados.',
      inf: 'Informática: valorar las consecuencias sociales de los sistemas algorítmicos.',
    },
    tools: [
      'asistente escolar de IA autorizado',
      'procesador de textos',
      'protocolo estructurado de prompts y decisiones',
    ],
    productCriteria: [
      'Coherencia, diferenciación y densidad de pruebas del propio juicio',
      'Transferencia autónoma a materiales de clase o a casos concretos',
      'Comprobación crítica en lugar de adopción acrítica de las propuestas de la IA',
      'Protocolo completo y comprensible del uso de la IA',
    ],
  },
  diy: {
    title: 'Examen DIY',
    shortDescription:
      'El alumnado desarrolla, individualmente o en parejas, su propio examen que abarca los tres niveles de exigencia, incluida la solución modelo, el criterio de corrección y la fundamentación didáctica.',
    mediaCompetence: 'Resolver problemas y actuar',
    taskDu:
      'Diseña (o diseñad en tándem) un examen sobre {T} con al menos tres subtareas de los niveles de exigencia I, II y III. Elaborad una solución modelo completa con reparto de puntos, fundamentad la elección de las tareas y poned a prueba al menos una tarea en un ensayo con compañeros y compañeras.',
    taskSie:
      'Diseñen (individualmente o en tándem) un examen o control de aprendizaje sobre {T} con subtareas de los niveles de exigencia I, II y III. Elaboren un criterio de corrección completo con solución modelo, fundamenten su elección de tareas desde lo disciplinar y pongan a prueba al menos una tarea en un ensayo entre pares.',
    variants:
      'Versión compacta en 90 minutos: diseñar dos tareas (niveles II y III) con solución modelo comentada; versión ampliada: los tándems resuelven mutuamente una tarea y dan retroalimentación sobre su comprensibilidad.',
    steps: [
      'Aclarar en común el marco temático, las competencias y el significado de los niveles de exigencia I a III.',
      'Concebir el diseño de tareas para los tres niveles de exigencia, incluido el impulso de material.',
      'Elaborar la solución modelo completa, el reparto de puntos y una breve fundamentación de la selección de tareas.',
      'Realizar un ensayo por muestreo con otro tándem y precisar la formulación de las tareas.',
      'Entregar el examen revisado con la solución modelo y una breve reflexión sobre el proceso.',
    ],
    example:
      'Matemáticas, curso 8 (funciones lineales): los tándems construyen una tarea básica, una tarea de modelización sobre tarifas de móvil y una tarea de detección de errores (nivel III); comprueban mutuamente el tiempo de resolución y corrigen los enunciados poco claros.',
    subjectHints: {
      ma: 'Matemáticas: combinar destrezas básicas, modelización en contextos reales y una tarea de fundamentación.',
      de: 'Alemán: crear una tarea de comprensión lectora, de análisis lingüístico y de escritura junto con su parrilla de evaluación.',
      fs: 'Lenguas extranjeras: diseñar una tarea de lectura, mediación y escritura con criterio de corrección.',
      nw: 'Ciencias naturales: construir una tarea de conocimientos, análisis de datos y valoración.',
      gesch: 'Historia: trabajo con fuentes mediante operadores graduados (describir, situar, valorar).',
      inf: 'Informática: desarrollar tareas de trazado de código, diseño de algoritmos y diagnóstico de errores.',
    },
    tools: [
      'papel o procesador de textos colaborativo',
      'resumen de operadores de la asignatura',
      'cuestionario de retroalimentación para el ensayo entre pares',
    ],
    productCriteria: [
      'Enunciados claros y comprensibles con operadores adecuados',
      'Cobertura equilibrada de los niveles de exigencia I a III',
      'Solución modelo correcta y explicada de forma comprensible',
      'Asignación fundamentada a las competencias evaluadas',
      'Incorporación visible de las retroalimentaciones del ensayo',
    ],
  },
  ob: {
    title: 'Examen con materiales abiertos (Open Media / Book)',
    shortDescription:
      'Examen supervisado con materiales de ayuda autorizados de forma específica (carpeta propia, libro especializado, chuleta o fuentes digitales definidas); se evalúan la transferencia y la capacidad de juicio, no la memorización.',
    mediaCompetence: 'Buscar, procesar y conservar',
    taskDu:
      'Resuelve en presencia una tarea de transferencia y de resolución de problemas sobre {T}. Puedes utilizar los documentos acordados; documenta de forma comprensible en tus soluciones a qué regla, fórmula o fuente recurres y transfírela al nuevo caso.',
    taskSie:
      'Resuelva en presencia una tarea de transferencia y de resolución de problemas sobre {T}. Puede utilizar los documentos acordados; documente de forma comprensible en sus soluciones a qué regla, método o fuente recurre y transfíerala al nuevo caso.',
    variants:
      'Entrada de bajo umbral («examen de chuleta»): una única hoja DIN A4 redactada a mano por el propio alumnado es el único material permitido y se entrega junto con el examen; en la escuela secundaria alemana de vía académica (Gymnasium), la escuela integral alemana (IGS) y la escuela integral cooperativa alemana (KGS) se puede combinar como sustitutivo con una breve conversación oral de examen.',
    steps: [
      'Definir por adelantado y de forma vinculante los materiales permitidos (p. ej., carpeta propia, colección de fórmulas, resumen de una página o paquete de fuentes offline).',
      'Orientar las tareas consistentemente a los niveles de exigencia II y III (análisis de casos, diagnóstico de errores, comparación, transferencia a material desconocido).',
      'Hora de preparación: el alumnado estructura sus documentos (copiar de los libros cuesta demasiado tiempo en el examen).',
      'Realización en presencia con la obligación clara de indicar fuente o localización de los materiales utilizados.',
      'Conversación posterior (o breve coloquio): ¿qué materiales resultaron útiles y cómo se logró la transferencia?',
    ],
    example:
      'Biología, curso 9 (ecosistema bosque): con la carpeta de clase abierta, el alumnado analiza nuevos datos de medición de un arroyo dañado, fundamenta cadenas causales y valora dos propuestas de saneamiento.',
    subjectHints: {
      ma: 'Matemáticas: tarea de modelización abierta con un cuaderno de reglas elaborado por el propio alumnado; fundamentar el camino de solución y los supuestos del modelo.',
      nw: 'Ciencias naturales: interpretar una ficha de experimento o de datos desconocida con ayuda de la propia carpeta de clase.',
      gw: 'Historia / Política / Geografía: situar una fuente o estadística nueva con ayuda de modelos de análisis conocidos.',
      inf: 'Informática: resolver una tarea de programación o modelización con la documentación del lenguaje autorizada.',
      spr: 'Lenguas: comparación de textos o mediación lingüística con diccionario y registro propio de recursos estilísticos.',
    },
    tools: [
      'carpeta de clase propia o página de conocimientos estructurada (analógico)',
      'opcionalmente un conjunto de materiales offline definido o fuentes digitales especializadas',
    ],
    productCriteria: [
      'Transferencia autónoma de conocimientos disciplinares a material desconocido',
      'Fundamentación coherente y uso preciso del lenguaje disciplinar',
      'Selección con propósito y etiquetado transparente de los materiales utilizados',
      'Estructuración clara de la argumentación o del camino de solución',
    ],
    fbgCustomCriteria: [
      { id: 'pic_ob_quellenwahl', label: 'selección con propósito y cita correcta de los materiales y fuentes utilizados' },
      { id: 'pic_ob_argumentation', label: 'relación y fundamentación autónomas y lenguaje disciplinar preciso' },
    ],
  },
  alc: {
    title: 'Examen a la carta',
    shortDescription:
      'A partir de un menú de tareas con diferenciación interna, valores de puntos transparentes y niveles de exigencia, el alumnado compone sus propias tareas de examen siguiendo reglas.',
    mediaCompetence: '—',
    taskDu:
      'Compón tu examen a partir del menú de tareas sobre {T}: elige un entrante (conocimientos básicos, nivel I), dos platos principales (aplicación, nivel II) y un postre (transferencia o valoración, nivel III), de modo que tu selección alcance exactamente el valor de puntos objetivo exigido.',
    taskSie:
      'Componga su examen a partir del menú de tareas sobre {T}: elija un bloque de fundamentos (nivel I), dos bloques de aplicación (nivel II) y un bloque de transferencia o valoración (nivel III), de modo que su selección alcance el valor total de puntos exigido.',
    variants:
      'La elección no solo por acceso temático, sino también por forma de representación (p. ej., texto continuo, esquema comentado, mapa estructural o evaluación de tablas) con la misma competencia objetivo.',
    steps: [
      'Definir las competencias clave de la unidad y desarrollar por cada nivel de exigencia (entrante / plato principal / postre) dos o tres tareas opcionales equivalentes.',
      'Entrenar de antemano la regla del menú y el peso de los puntos en una hoja de ejercicios en clase, para no perder tiempo de selección en el examen.',
      'Inicio del examen: 5 minutos de tiempo de lectura y de selección con el marcado del menú elegido.',
      'Resolución supervisada de las tareas elegidas en presencia.',
      'Breve autoevaluación al final: ¿por qué elegí esta combinación y qué me resultó especialmente bien logrado?',
    ],
    example:
      'Inglés, curso 7: parte obligatoria de listening para todos; después, elección de menú en reading / mediación y en el impulso de escritura (entrada de diario, guía por correo electrónico o escena dialogada con el mismo marco de competencias y puntos).',
    subjectHints: {
      all: 'Utilizable en casi todas las asignaturas desde el curso 3 como control escrito de aprendizaje con diferenciación interna.',
      ma: 'Matemáticas: tareas básicas obligatorias más la elección entre fundamentación matemática y modelización de situaciones reales.',
      de: 'Alemán: elección entre distintos accesos al texto o formas de escritura con un perfil de exigencia comparable.',
    },
    tools: [
      'hoja de menú de tareas estructurada con cuenta de puntos (analógico o digital)',
    ],
    productCriteria: [
      'Composición conforme a las reglas de los niveles de exigencia requeridos',
      'Corrección y profundidad de las soluciones de las tareas elegidas',
      'Representación coherente y lenguaje disciplinar en los formatos elegidos',
      'Breve fundamentación reflexionada de la propia selección de tareas',
    ],
  },
  blog: {
    title: 'Blog que acompaña el proceso',
    shortDescription:
      'El alumnado documenta y reflexiona de forma continua, a lo largo de varias etapas, su trabajo con un tema de clase en un blog protegido del curso y comenta las entradas.',
    mediaCompetence: 'Comunicar y cooperar',
    taskDu:
      'Acompaña tu trabajo sobre {T} en al menos cuatro entradas de blog con fecha: (1) pregunta de investigación y conocimientos previos, (2) investigación / análisis de materiales, (3) obstáculos y revisión tras la retroalimentación, (4) conclusión disciplinar. Escribe además dos comentarios disciplinares constructivos sobre entradas de tus compañeros y compañeras.',
    taskSie:
      'Acompañe su trabajo sobre {T} en al menos cuatro entradas de blog con fecha: (1) pregunta de investigación y punto de partida, (2) análisis de fuentes o de materiales, (3) obstáculos y revisión tras la retroalimentación, (4) conclusión disciplinar. Redacte además dos comentarios disciplinares guiados por criterios sobre entradas del curso.',
    variants:
      'Selección de portafolio al final: de cinco entradas escritas, el alumnado elige sus dos más fuertes más la entrada de reflexión para la calificación y las explica en una breve conversación final.',
    steps: [
      'Crear el espacio de curso protegido en la plataforma de aprendizaje escolar y acordar la netiqueta de comentarios y los hitos.',
      'Redactar la entrada inicial en clase (pregunta, hipótesis u observación de partida).',
      'Publicar entradas intermedias sobre las etapas de clase con citas de fuentes, gráficos propios o datos de medición.',
      'Realizar una ronda mutua de comentarios entre pares con preguntas guía y revisar visiblemente al menos una entrada.',
      'Escribir la entrada final con balance y presentar la selección en una breve presentación o en la tutoría.',
    ],
    example:
      'Geografía / Ciencias sociales, curso 9 («adaptación al clima ante nuestra puerta»): durante tres semanas surgen entradas con fotos propias del lugar, observaciones del microclima, comentarios entre pares y una propuesta de medidas fundamentada.',
    subjectHints: {
      de: 'Alemán: diario de lectura que acompaña una lectura, con hipótesis de interpretación y discusión entre pares.',
      gw: 'Ciencias sociales: seguir de forma continua un tema de la semana o un caso municipal.',
      nw: 'Ciencias naturales: evaluar de forma continua una observación a largo plazo (p. ej., crecimiento de plantas, datos meteorológicos).',
      sem: 'Asignatura de seminario: diario de investigación camino del trabajo monográfico.',
    },
    tools: [
      'plataforma de aprendizaje escolar conforme a la protección de datos (módulo de blog o foro, sin web pública)',
      'procesador de textos',
    ],
    productCriteria: [
      'Continuidad y cumplimiento de plazos a lo largo de todos los hitos',
      'Sustancia disciplinar, trabajo con fuentes y ejemplos propios',
      'Evolución comprensible tras las dificultades y las retroalimentaciones',
      'Comentarios entre pares constructivos y centrados en el contenido',
    ],
    didacticWarning:
      'Utilizar únicamente plataformas de aprendizaje escolares protegidas: no publicar en internet abierto aportaciones del alumnado con datos personales.',
    fbgCustomCriteria: [
      { id: 'pic_blog_regelmaessigkeit', label: 'documentación regular y estructurada de los pasos de aprendizaje y de trabajo' },
      { id: 'pic_blog_fachlichkeit', label: 'profundidad disciplinar, referencia a fuentes y términos técnicos precisos en las entradas' },
      { id: 'pic_blog_reflexion', label: 'análisis honesto de los obstáculos, los intentos fallidos y los caminos de solución' },
      { id: 'pic_blog_peer', label: 'comentarios constructivos y guiados por criterios sobre las entradas de otras personas' },
    ],
  },
  wiki: {
    title: 'Wiki',
    shortDescription:
      'El grupo de aprendizaje construye juntos un léxico disciplinar interconectado; los desempeños individuales y las correcciones entre pares quedan transparentes en el historial de versiones y en una breve presentación.',
    mediaCompetence: 'Buscar, procesar y conservar',
    taskDu:
      'Construid juntos un wiki del curso sobre {T}. Hazte personalmente responsable de al menos un artículo principal con citas de fuentes, enlaza en el wiki los términos vecinos pertinentes y revisa un artículo de otra persona de forma comprensible, en lo disciplinar o en lo lingüístico.',
    taskSie:
      'Construyan juntos un wiki del curso sobre {T}. Asuman personalmente la responsabilidad de al menos un artículo principal con citas de fuentes, enlacen sistemáticamente los términos vecinos pertinentes y corrijan un artículo ajeno de forma comprensible a través del historial de versiones.',
    variants:
      'Versión compacta: glosario disciplinar común antes de una fase de exámenes; variante de la IA como objeto de estudio (K 04): revisar un borrador generado por la IA en busca de errores y reescribirlo como artículo de wiki documentado.',
    steps: [
      'Diseñar en el plenario el mapa temático y la estructura de artículos, repartir responsabilidades y acordar reglas de estilo.',
      'Investigar fuentes y crear el primer borrador propio con encabezados, definiciones y ejemplos.',
      'Establecer referencias cruzadas con artículos del wiki afines del grupo y aclarar las interfaces que falten.',
      'Ronda de corrección entre pares: revisar un artículo ajeno en cuanto a corrección, comprensibilidad y citas y mejorarlo en el historial de versiones.',
      'Presentar brevemente en el plenario el artículo propio y la decisión de interconexión más importante.',
    ],
    example:
      'Biología, curso 8 («célula y metabolismo»): cada persona redacta un artículo sobre un orgánulo o un proceso, vincula los flujos de sustancias con los artículos vecinos y presenta en dos minutos una cadena de interconexiones.',
    subjectHints: {
      nw: 'Ciencias naturales: red conceptual sobre sistemas corporales, clases de sustancias o formas de energía.',
      gesch: 'Historia: wiki de épocas con artículos sobre acontecimientos, personas y fuentes.',
      inf: 'Informática: obra de consulta sobre protocolos de red, estructuras de datos o conceptos de seguridad.',
      spr: 'Lenguas: wiki de épocas, personajes o cultura de los países en la lengua meta.',
    },
    tools: [
      'módulo wiki de la plataforma de aprendizaje escolar (con historial de versiones)',
      'documentos de texto colaborativos',
    ],
    productCriteria: [
      'Corrección disciplinar y estilo de léxico adecuado al destinatario',
      'Estructuración pensada y referencias cruzadas internas con sentido',
      'Citas de fuentes y de imágenes limpias',
      'Corrección entre pares constructiva y documentada en el historial de versiones',
    ],
    fbgCustomCriteria: [
      { id: 'pic_wiki_fachrichtigkeit', label: 'corrección disciplinar, comprensibilidad y estilo léxico de los artículos propios' },
      { id: 'pic_wiki_vernetzung', label: 'enlaces internos con sentido, estructuración y citas de fuentes correctas' },
      { id: 'pic_wiki_kollaboration', label: 'contribución propia comprensible y revisión constructiva de artículos ajenos en el historial de versiones' },
    ],
  },
  foto: {
    title: 'Historia en fotos (fotostory)',
    shortDescription:
      'Un proceso, conflicto o material narrativo disciplinar se narra visualmente en una secuencia planificada de fotos escenificadas por el propio alumnado, con globos de diálogo o textos de imagen.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Contad {T} como historia en fotos con 6 a 10 imágenes tomadas por vosotros mismos. Planificad antes un storyboard breve, añadid globos de diálogo o subtítulos precisos y explicad en la presentación dos decisiones deliberadas sobre perspectiva y encuadre.',
    taskSie:
      'Realicen {T} como historia en fotos con 6 a 10 imágenes tomadas por ustedes mismos. Planifiquen antes un storyboard, añadan textos de imagen o diálogos precisos y expliquen en el marco de la presentación sus decisiones de diseño visual.',
    variants:
      'Respetuoso con la protección de datos mediante objetos, figuras de papel, modelos de Lego o plastilina o detalles (manos / atrezo) en lugar de rostros reconocibles; analógico como serie de pósteres o digital como libro electrónico / diapositivas.',
    steps: [
      'Aclarar el núcleo disciplinar o el arco narrativo y condensarlo en 6 a 10 momentos clave.',
      'Bocetar el storyboard: fijar tamaño de plano, perspectiva de cámara, atrezo y texto breve por imagen.',
      'Tomar las fotos en el edificio escolar respetando los derechos de imagen y la luz / nitidez.',
      'Montar la secuencia de imágenes, insertar globos de diálogo o textos precisos y revisarlos en el control entre pares.',
      'Presentar la historia en fotos y fundamentar la relación entre contenido disciplinar y diseño de las imágenes.',
    ],
    example:
      'Valores y Normas / Religión, curso 6 («coraje civil en la escuela»): los grupos escenifican una situación de conflicto con dos desenlaces en 8 imágenes fijas (sin rostros de personas no participantes) y fundamentan su elección de perspectiva.',
    subjectHints: {
      spr: 'Alemán / Lenguas extranjeras: adaptar la escena clave de un relato corto o escenificar fotográficamente un diálogo cotidiano en la lengua meta.',
      gesch: 'Historia: recrear una situación cotidiana histórica con atrezo / símbolos y explicar la referencia a las fuentes.',
      we: 'Religión / Valores y Normas: visualizar un dilema moral con alternativas de acción.',
      ku: 'Arte: emplear tamaños de plano, perspectiva e iluminación de forma deliberada para dirigir el significado.',
      nw: 'Biología / Química: etapas de un ciclo o un fenómeno cotidiano como serie fotográfica comentada.',
    },
    tools: [
      'cámara del smartphone o de la tableta',
      'plantilla de storyboard (papel o digital)',
      'aplicación de presentación, diseño o cómic',
    ],
    productCriteria: [
      'Coherencia disciplinar e hilo conductor de la secuencia de imágenes',
      'Uso deliberado de tamaños de plano y perspectivas de cámara',
      'Interacción concisa entre imagen y texto / globos de diálogo',
      'Fundamentación comprensible de las decisiones de diseño',
    ],
    sisterAppNote: 'Apoya la planificación de planos y secuencias de imágenes antes de fotografiar.',
    didacticWarning:
      'Respetar los derechos de la personalidad: no fotografiar a personas no participantes; a petición, trabajar con figuras, modelos o tomas de detalle sin rostros.',
  },
  post: {
    title: 'Publicación en redes sociales',
    shortDescription:
      'Un contenido disciplinar complejo se condensa, en una simulación offline protegida, como publicación informativa en varias partes (carrusel), adaptada al público objetivo, y se reflexiona con mirada crítica a los medios.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Diseña en una plantilla offline una publicación informativa o un carrusel de diapositivas (3 a 5 fichas) sobre {T} que informe con corrección disciplinar a tus iguales. Añade el texto de acompañamiento y las referencias a las fuentes y fundamenta en un breve comentario qué simplificaste y dónde la simplificación resulta problemática en las plataformas.',
    taskSie:
      'Diseñen en un entorno de simulación offline un carrusel informativo (3 a 5 diapositivas) sobre {T} que prepare contenidos disciplinares complejos de forma adecuada al público objetivo. Añadan el texto de acompañamiento y las citas de fuentes y reflexionen por escrito o en una breve conversación sobre las oportunidades y los límites de la condensación mediática.',
    variants:
      'Variante de verificación de hechos (K 04): refutar disciplinariamente una publicación de afirmaciones errónea (o generada por IA) y presentarla como carrusel de rectificación; también posible en fichas cuadradas de papel.',
    steps: [
      'Determinar el núcleo disciplinar: ¿qué tres o cuatro afirmaciones clave deben conservar la precisión disciplinar pese a la brevedad?',
      'Planificar la dramaturgia de las fichas (gancho / pregunta guía → explicación / gráfico → ejemplo / contextualización → fuentes).',
      'Crear localmente la simulación de la publicación (dibujo o gráfico propios, fotos libres o propias, texto de acompañamiento breve).',
      'Realizar un recorrido de galería o una breve presentación en el grupo de aprendizaje.',
      'Reflexión crítica sobre los medios: ¿qué detalles cayeron víctimas del recorte y cómo actúan los mecanismos de atención?',
    ],
    example:
      'Política / Historia, curso 9: carrusel informativo en cinco partes sobre una fuente histórica o una estadística del cambio climático, con diapositiva de fuentes y reflexión sobre las simplificaciones populistas.',
    subjectHints: {
      de: 'Alemán: condensación de textos informativos, recomendación de libros o análisis de estrategias de encuadre lingüístico.',
      gesch: 'Historia: contextualización de una fuente o verificación de hechos sobre un mito histórico.',
      pol: 'Política / Economía: visualizar de forma comprensible un procedimiento de decisión política o información para consumidores.',
      nw: 'Biología / Química / Física: examinar un mito cotidiano desde las ciencias naturales (carrusel a lo cazamitos).',
      ku: 'Arte: emplear conscientemente la tipografía, la jerarquía imagen-texto y el efecto del color.',
    },
    tools: [
      'entorno local de simulación de redes sociales (sin cuenta)',
      'programa de presentación o de gráficos',
      'fichas cuadradas de cartón (analógico)',
    ],
    productCriteria: [
      'Corrección disciplinar pese a la condensación concisa',
      'Estructura dramatúrgica con sentido de las fichas (interacción imagen-texto)',
      'Referencias a fuentes comprensibles',
      'Reflexión crítica de las simplificaciones elegidas y de su efecto en el público objetivo',
    ],
    sisterAppNote: 'Crea publicaciones ficticias en redes sociales localmente en el navegador, sin cuentas reales en plataformas.',
    didacticWarning:
      'No exigir nunca redes sociales reales ni cuentas privadas del alumnado: utilizar únicamente maquetas locales o formatos en papel.',
  },
  prof: {
    title: 'Perfil en redes sociales',
    shortDescription:
      'El alumnado diseña un perfil ficticio para un personaje literario, un actor histórico o una entidad disciplinar (p. ej., elemento químico, órgano) con biografía, historial de publicaciones e interacciones.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Crea en una plantilla offline un perfil ficticio sobre {T}: una breve biografía expresiva, al menos cuatro publicaciones ordenadas cronológicamente sobre puntos de inflexión y tres comentarios disciplinariamente coherentes de otras figuras o actores implicados. Documenta cada elemento en la hoja de acompañamiento con fuentes textuales o disciplinares.',
    taskSie:
      'Creen en una plantilla de simulación offline un perfil ficticio sobre {T}: breve biografía, al menos cuatro publicaciones justificadas cronológicamente sobre estaciones clave y tres interacciones disciplinariamente coherentes de actores relevantes. Documenten todos los datos en un comentario de fuentes.',
    variants:
      'Tarea de clase interconectada: distintos grupos diseñan perfiles de diferentes actores (p. ej., personajes de un drama o partes en conflicto) y redactan en papel / plantilla comentarios fundamentados entre sí.',
    steps: [
      'Elegir el personaje, el actor histórico o el objeto disciplinar y recopilar los rasgos clave con citas de respaldo.',
      'Estructurar la ficha / biografía y las estaciones o propiedades centrales de forma cronológica o lógica.',
      'Elaborar en la plantilla local las publicaciones, los motivos de imagen y los comentarios recíprocos de otros actores.',
      'Completar la hoja de respaldo: ¿qué detalle se apoya en qué pasaje textual, fuente o información disciplinar?',
      'Presentar el perfil y reflexionar en la breve conversación sobre los límites de la forma de representación moderna (control de anacronismos).',
    ],
    example:
      'Química, curso 8 («perfil de los elementos»): ficha de un elemento químico con «relaciones» (socios de reacción), apariciones cotidianas y advertencias de seguridad; o Alemán, curso 9: perfil del personaje de «La visita de la vieja dama» con citas de respaldo.',
    subjectHints: {
      de: 'Alemán: hacer visible la caracterización del personaje y el entramado de relaciones de una obra completa.',
      fs: 'Lenguas extranjeras: diseñar un perfil de personaje o de región en la lengua meta.',
      gesch: 'Historia: representar grupos de actores históricos con una reflexión explícita sobre los anacronismos.',
      nw: 'Biología / Química: retratar órganos, especies animales o elementos químicos con sus propiedades e interacciones.',
    },
    tools: [
      'simulador local de redes sociales',
      'software de presentación o plantilla de póster (analógico)',
    ],
    productCriteria: [
      'Corrección disciplinar y citas textuales / de fuentes de todos los elementos del perfil',
      'Desarrollo coherente a lo largo de la secuencia temporal de publicaciones',
      'Representación certera de las relaciones en los comentarios de los actores',
      'Valoración reflexionada de las oportunidades y los límites de la metáfora del perfil',
    ],
    sisterAppNote: 'Ofrece vistas locales de perfiles y publicaciones sin publicación en línea.',
    didacticWarning:
      'No crear cuentas reales. En la clase de historia, reflexionar expresamente sobre la diferencia entre fuente histórica y formato de comunicación actual.',
    fbgCustomCriteria: [
      { id: 'pic_prof_quellenbelege', label: 'coherencia disciplinar y citas textuales / de fuentes documentadas de todos los elementos del perfil' },
    ],
  },
  comic: {
    title: 'Cómic',
    shortDescription:
      'El alumnado organiza imágenes, viñetas, bocadillos y pies de foto en una secuencia clara para transmitir contenidos disciplinares de forma narrativa y visualmente condensada.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Crea un cómic explicativo sobre {T} de entre 8 y 10 viñetas. Diseña primero un guion gráfico, combina imagen y texto (bocadillos, pies de foto) de forma intencionada para tu público objetivo y fundamenta tus decisiones de diseño.',
    taskSie:
      'Desarrolle un cómic disciplinar sobre {T} de entre 8 y 10 viñetas. Planifique previamente escenas, encuadres y diálogos en un guion gráfico, cuide la interacción coherente entre imagen y texto y fundamente sus decisiones de diseño.',
    variants:
      'Analógico en papel o cartulina de dibujo, o digital en un editor de cómics; como cómic explicativo para cursos inferiores o como relato controvertido multiperspectiva.',
    steps: [
      'Aclarar los contenidos, condensarlos en ideas clave y definir la línea narrativa o argumental.',
      'Diseñar el guion gráfico con escenas, encuadres, bocadillos y dirección de lectura.',
      'Elaborar personajes, escenarios y viñetas de forma analógica o digital.',
      'Comprobar en revisión entre pares la interacción imagen-texto, los contrastes, la legibilidad y la exactitud disciplinar.',
      'Presentar el cómic y fundamentar las principales decisiones de diseño así como el proceso de trabajo.',
    ],
    example:
      'Biología, curso 8 («El recorrido de un trozo de manzana por la digestión»): el alumnado diseña un cómic explicativo de 8 a 10 viñetas para un curso inferior con guion gráfico, términos técnicos y justificación de las transiciones entre viñetas.',
    subjectHints: {
      de: 'Alemán: ensayar la condensación narrativa o argumentativa y la interacción entre imagen y diálogo.',
      fs: 'Lenguas extranjeras: narrar visualmente diálogos cotidianos o literarios en la lengua meta.',
      gesch: 'Historia: condensar contextos históricos o multiperspectividad en secuencias de viñetas.',
      bio: 'Biología: representar procesos (p. ej., digestión, metabolismo) como cómic explicativo adaptado al público.',
      ku: 'Arte: diseñar deliberadamente la composición de viñetas, planos, contrastes y dirección de lectura.',
    },
    tools: [
      'papel y lápices (analógico)',
      'plantilla de guion gráfico',
      'programa de dibujo digital o herramienta de cómic / presentación',
    ],
    sisterAppNote: 'Ayuda a diseñar viñetas, encuadres y diálogos antes de la realización.',
    didacticWarning:
      'Cuidar una dirección de lectura clara, contrastes suficientes y legibilidad; en trabajos en grupo, mantener visibles las aportaciones individuales mediante el guion gráfico y los bocetos.',
    productCriteria: [
      'Exactitud disciplinar, exhaustividad y comprensibilidad para el público objetivo',
      'Legibilidad y dirección de lectura clara',
      'Interacción coherente entre imagen y texto',
      'Fundamentación de las decisiones de diseño y proceso de trabajo trazable (guion gráfico, bocetos)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_comic_fachlichkeit', label: 'exactitud disciplinar, exhaustividad y comprensibilidad para el público objetivo' },
      { id: 'pic_comic_leserichtung', label: 'legibilidad, dirección de lectura clara e interacción coherente entre imagen y texto' },
      { id: 'pic_comic_prozess', label: 'fundamentación de las decisiones de diseño y documentación trazable del proceso (guion gráfico, bocetos)' },
    ],
  },
  pod: {
    title: 'Podcast',
    shortDescription:
      'Una serie sonora estructurada (conversación disciplinar, entrevista a una persona experta o reportaje) en la que el alumnado hace audible un tema desde varias perspectivas, hablando sin papel.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Producid un episodio de podcast (4 a 7 minutos) sobre {T}, p. ej., como conversación disciplinar controvertida o entrevista a una persona experta. Trabajad con un plan editorial de palabras clave en lugar de un texto completo leído, cuidad el equilibrio de los turnos de palabra y entregad también el plan editorial junto con la lista de fuentes.',
    taskSie:
      'Produzcan un episodio de podcast (5 a 8 minutos) sobre {T}, por ejemplo, como conversación disciplinar analítica o entrevista a una persona experta. Hablen libremente a partir de un plan editorial de palabras clave, cuiden el equilibrio de los turnos de conversación y entreguen el plan editorial junto con el listado de fuentes.',
    variants:
      'Escuela primaria: breve acertijo sonoro o contribución informativa para escuchar (2 min); lenguas extranjeras: episodio de podcast en la lengua meta; trabajo individual: columna de audio; posible grabación en una sola toma sin software de edición.',
    steps: [
      'Aclarar la pregunta guía, el formato del episodio (entrevista, controversia, reportaje explicativo) y los roles del equipo editorial.',
      'Realizar la investigación disciplinar y crear un plan de secuencia con palabras clave (intro / entrada sonora, partes principales, conclusión); nada de guion leído palabra por palabra.',
      'Hacer una grabación de prueba breve (30 s) para probar la resonancia de la sala, la distancia al micrófono y el habla libre.',
      'Grabar la toma principal y, si hace falta, editar con cuidado (utilizar sintonías libres de licencia solo con moderación).',
      'Entregar el archivo de audio con el plan editorial y las fuentes y presentarlo por tramos en clase.',
    ],
    example:
      'Geografía, curso 8 («los mares de Europa bajo presión»): equipos de tres elaboran un episodio de la radio escolar sobre las acuiculturas en Noruega desde la perspectiva de la pesca, la biología marina y las consumidoras; hablado libremente a partir de un plan de secuencia de una página.',
    subjectHints: {
      all: 'Utilizable de forma interdisciplinar: desde la reseña de libros hasta la evaluación de las consecuencias tecnológicas.',
      fs: 'Lenguas extranjeras: motivo de habla auténtico (p. ej., podcast juvenil sobre intercambios, cultura o lectura).',
      ma: 'Matemáticas: «las matemáticas en la vida diaria»: cómo engañan las estadísticas o cómo los algoritmos toman decisiones.',
      gw: 'Historia / Política: hacer audibles perspectivas contrapuestas sobre una cuestión polémica.',
    },
    tools: [
      'notas de voz / grabación de audio en tableta o smartphone',
      'programa sencillo de edición de audio (opcional en toma única)',
      'plan editorial de palabras clave',
    ],
    productCriteria: [
      'Profundidad disciplinar, diferenciación y base de fuentes correctas',
      'Arco de tensión claro desde la entrada hasta la conclusión',
      'Habla libre y natural (sin leer) con turnos de palabra equilibrados',
      'Grabación de sonido bien comprensible y edición armónica',
    ],
    sisterAppNote: 'Ayuda a estructurar las fases de conversación, los roles y las fichas de palabras clave.',
  },
  hoer: {
    title: 'Radionovela y audiolibro',
    shortDescription:
      'Textos literarios, escenas históricas o temas informativos se escenifican acústicamente y se interpretan mediante la expresión oral, el reparto de papeles y sonidos producidos por el propio alumnado.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Diseñad una radionovela breve (3 a 6 minutos) sobre {T}. Escribid un guion de radionovela con indicaciones de dirección y de efectos sonoros, producid vosotros mismos los sonidos adecuados y explicad en el comentario de acompañamiento qué interpretación destaca vuestra puesta en escena acústica.',
    taskSie:
      'Monten una radionovela (4 a 7 minutos) sobre {T}. Elaboren un guion con dirección oral y sonora, empleen sonidos y entonación de forma deliberada y fundamenten sus decisiones interpretativas en el comentario de dirección.',
    variants:
      'Escuela primaria y escuela de educación especial (Foerderschule): lectura de audiolibro expresiva de un pasaje textual con caja de sonidos, en vivo en el aula; secundaria I/II: diseñar como escena de radionovela las lagunas de una lectura.',
    steps: [
      'Analizar la base: ¿qué atmósfera, qué conflicto y qué caracterización de los personajes deben hacerse audibles?',
      'Escribir el guion de radionovela con diálogos, indicaciones de ritmo / énfasis y pistas de efectos sonoros.',
      'Producir por sí mismos sonidos cotidianos (efectos Foley) y ensayar los papeles desde la voz.',
      'Grabar las escenas y unirlas en el trabajo multicanal (respetar estrictamente los derechos de autor en la música).',
      'Presentación auditiva en el curso con una breve explicación de las decisiones de dirección e interpretación.',
    ],
    example:
      'Alemán, curso 6 (baladas / textos narrativos): los grupos pequeños sonorizan una balada con sonidos cotidianos propios y una entonación en contraste y fundamentan cómo el ritmo y las pausas marcan el punto de giro.',
    subjectHints: {
      de: 'Alemán: hacer audible la interpretación literaria mediante la entonación, las pausas y el paisaje sonoro.',
      fs: 'Lenguas extranjeras: radionovela para entrenar pronunciación, entonación y expresión en la lengua meta.',
      mu: 'Música: combinar historias sonoras, composición de ruidos (Foley) y motivos musicales conductores.',
      we: 'Religión / Valores y Normas: sonorizar parábolas o historias de dilemas desde varias perspectivas.',
    },
    tools: [
      'grabación de audio en tableta / smartphone',
      'objetos cotidianos / instrumentos para efectos en vivo',
      'opcionalmente una aplicación de edición de audio',
    ],
    productCriteria: [
      'Interpretación coherente o coherencia disciplinar de la escena',
      'Diseño vocal y oral expresivo y adecuado al papel',
      'Uso deliberado y conforme al derecho de autor de sonidos propios',
      'Guion de radionovela pensado y decisiones de dirección fundamentadas',
    ],
  },
  mus: {
    title: 'Proyecto creativo musical',
    shortDescription:
      'El alumnado sonoriza, compone o rapea contenidos disciplinares o literarios, con instrumentos, herramientas de loops o un apoyo documentado de forma reflexiva.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Desarrollad una canción, un rap o una composición sonora sobre {T}. Cuidad de que la atmósfera musical, el ritmo y el texto porten con acierto el contenido disciplinar, presentad o tocado vuestra pieza y explicad vuestras decisiones compositivas.',
    taskSie:
      'Desarrollen una composición musical, una sonorización o una interpretación de canción sobre {T}. Enlacen con coherencia el mensaje disciplinar o textual y los parámetros musicales, presenten el resultado y fundamenten sus decisiones de diseño.',
    variants:
      'Puramente acústico con instrumentos de clase / percusión corporal, digital con secuenciadores de loops o, en la asignatura de música, como análisis crítico y reelaboración propia de una pista de acompañamiento generada por IA.',
    steps: [
      'Fijar el núcleo de contenido (p. ej., atmósfera de un poema, motivo histórico o términos disciplinares) y los medios de expresión musical.',
      'Diseñar el texto o la estructura del desarrollo así como el ritmo, la armonía o los timbres.',
      'Elaborar el arreglo con instrumentos, voz o software de loops y refinarlo tras una retroalimentación intermedia.',
      'Interpretarlo en vivo o grabarlo con nitidez.',
      'Reflexionar en la breve conversación las decisiones de diseño (tempo, instrumentación, relación texto-música y, en su caso, uso de la herramienta).',
    ],
    example:
      'Música / Alemán, curso 8: sonorización de un poema urbano como pista de palabra hablada con loops rítmicos grabados por el propio grupo; en el coloquio el grupo fundamenta los cambios de tonalidad, tempo y estructura.',
    subjectHints: {
      mu: 'Música: composición de canciones, música de cine para una escena muda o copia de estilo con análisis de parámetros.',
      de: 'Alemán: sonorización de lírica o adaptación como rap para hacer visibles el metro y la atmósfera.',
      fs: 'Lenguas extranjeras: escribir la letra de una canción en la lengua meta y recitarla rítmicamente.',
    },
    tools: [
      'instrumentos de clase / voz / percusión corporal',
      'programas de audio y de loops en tabletas',
      'partitura u hoja de texto',
    ],
    productCriteria: [
      'Relación coherente entre el mensaje disciplinar o textual y la música',
      'Fuerza expresiva musical y seguridad rítmica y de diseño',
      'Interpretación cuidadosa o calidad de la grabación',
      'Reflexión comprensible de las decisiones compositivas',
    ],
  },
  film: {
    title: 'Cortometraje',
    shortDescription:
      'Un tema, experimento o texto se realiza con medios cinematográficos deliberados (storyboard, tamaños de plano, montaje, sonido) como cortometraje, documental o película en stop-motion.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Rodad un cortometraje o una película en stop-motion (2 a 4 minutos) sobre {T}. Planificad antes con un storyboard, utilizad deliberadamente al menos cuatro tamaños de plano distintos y entregad vuestro storyboard junto con el reparto de tareas para la proyección de la película.',
    taskSie:
      'Realicen un cortometraje o un documental (2 a 4 minutos) sobre {T}. Planifiquen con un storyboard vinculante, empleen los medios de diseño cinematográfico de forma deliberada para dirigir el significado y expliquen sus decisiones de montaje en la presentación.',
    variants:
      'Legetrick o stop-motion (ideal para las ciencias naturales y para la protección de datos sin rostros); película en un solo plano (one-shot) en una doble sesión como variante que ahorra tiempo.',
    steps: [
      'Fijar la idea central, la forma de la película (escénica, documental, Legetrick / stop-motion) y los roles del equipo de filmación.',
      'Elaborar guion y storyboard con tamaños de plano, movimiento de cámara y pista de sonido (control intermedio por el docente).',
      'Rodar cuidando el silencio, la luz, la inteligibilidad del sonido y los derechos de la personalidad.',
      'Montaje y sonorización posterior (solo música / sonidos libres de licencia o propios).',
      'Presentar la película y explicar la intención de efecto a partir de planos seleccionados.',
    ],
    example:
      'Arte / Alemán, curso 10: cortometraje de dos minutos y medio sobre una parábola con al menos cinco cambios de plano deliberados; el storyboard se revisa brevemente antes de empezar el rodaje.',
    subjectHints: {
      ku: 'Arte: ensayar de forma dirigida el lenguaje cinematográfico (perspectiva, luz, montaje, encuadre).',
      de: 'Alemán: llevar al cine un relato corto o traducir cinematográficamente un conflicto interior.',
      fs: 'Lenguas extranjeras: escena cotidiana, informativo o reportaje breve en la lengua meta.',
      nw: 'Ciencias naturales: película en stop-motion sobre la mitosis, el efecto de las enzimas o el movimiento de las placas tectónicas.',
      gesch: 'Historia: mini documental crítico sobre un lugar de memoria local.',
    },
    tools: [
      'cámara de tableta o smartphone (si procede, trípode sencillo)',
      'plantilla de storyboard',
      'app de edición de vídeo o de stop-motion',
    ],
    productCriteria: [
      'Interacción coherente entre el contenido disciplinar y el diseño cinematográfico',
      'Uso deliberado de tamaños de plano, perspectivas y montaje',
      'Sonido comprensible y realización técnica limpia',
      'Storyboard comprensible y reparto de tareas justo en el equipo',
    ],
    sisterAppNote: 'Facilita la creación de planos, textos e indicaciones de dirección antes del rodaje.',
    didacticWarning:
      'Respetar los derechos de la personalidad y de autor: filmar solo con consentimiento, no captar a personas no participantes en el fondo y utilizar únicamente música libre de licencia o propia.',
  },
  kam: {
    title: 'Análisis de procesos con la app de cámara',
    shortDescription:
      'Movimientos o procesos reales se graban por cuenta propia con cámara lenta, time-lapse o foto en serie, se descomponen en fases y se evalúan con términos técnicos.',
    mediaCompetence: 'Analizar y reflexionar',
    taskDu:
      'Grabad de forma estable un proceso real sobre {T} con cámara lenta, time-lapse o foto en serie. Descomponed la grabación en sus fases decisivas, marcad en la imagen fija los rasgos observables y explicad el desarrollo con precisión en el lenguaje disciplinar.',
    taskSie:
      'Registren un proceso sobre {T} con cámara lenta, time-lapse o foto en serie. Extraigan las fases relevantes del proceso a partir de imágenes fijas marcadas y evalúen observaciones, causas y enfoques de optimización con lenguaje disciplinar.',
    variants:
      'Resultado como tablero de imágenes fijas rotulado con flechas de fuerza / movimiento o como screencast de análisis de dos minutos con locución; borrar las grabaciones conforme a la protección de datos después de la evaluación.',
    steps: [
      'Fijar la pregunta de investigación y los criterios de observación del proceso.',
      'Elegir el modo de cámara (lenta, time-lapse, foto en serie), una posición fija y una escala de referencia en la imagen.',
      'Realizar el proceso y grabarlo desde una perspectiva lateral estable.',
      'Seleccionar las imágenes clave, marcar fases / ángulos / cambios y evaluarlos disciplinariamente.',
      'Presentar brevemente los resultados y reflexionar los límites de medición u observación.',
    ],
    example:
      'Educación física, curso 8 (salto de longitud o lanzamiento a canasta), o Física, curso 8 (choque elástico / movimiento pendular): los tándems analizan tres fases en su propio vídeo a cámara lenta y derivan indicaciones de corrección o regularidades fundamentadas.',
    subjectHints: {
      sp: 'Educación física: análisis del movimiento (fase preparatoria, principal y final) con asesoramiento técnico concreto.',
      ph: 'Física: medir imagen a imagen el movimiento acelerado, la parábola de tiro o la oscilación.',
      ch: 'Química: documentar en time-lapse el curso de una reacción, la cristalización o la difusión.',
      bio: 'Biología: la germinación en time-lapse o el estudio de los movimientos animales y humanos.',
      ma: 'Matemáticas: modelar relaciones funcionales (p. ej., curvas de llenado o parábolas de tiro) a partir de datos de vídeo.',
    },
    tools: [
      'cámara de tableta o smartphone (cámara lenta / time-lapse / foto en serie)',
      'herramienta de marcado de imágenes o de presentación',
    ],
    productCriteria: [
      'Perspectiva de cámara estable e informativa para la pregunta y elección adecuada del modo',
      'Selección y marcado certeros de las fases relevantes del proceso',
      'Interpretación disciplinar precisa con uso correcto de los términos técnicos',
      'Conclusiones o análisis de errores / optimización comprensibles',
    ],
    didacticWarning:
      'En la clase de educación física, filmar solo en tándems acordados; las grabaciones de compañeros y compañeras permanecen en local en los dispositivos escolares y se borran al terminar.',
  },
  erkl: {
    title: 'Crear, mejorar y remezclar vídeos explicativos',
    shortDescription:
      'El alumnado produce un vídeo explicativo propio y compacto (p. ej., Legetrick / screencast) o somete un vídeo existente a un control disciplinar y lo amplía de forma interactiva.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Creid un vídeo explicativo propio y breve (2 a 3 minutos) sobre {T} con esbozos y voz propia, o examinad críticamente un vídeo existente en busca de imprecisiones disciplinares y convertidlo en un vídeo de aprendizaje interactivo con preguntas de comprensión, indicaciones de corrección y paradas de pensamiento.',
    taskSie:
      'Conciben un vídeo explicativo compacto sobre {T}, o analizan desde la didáctica de la asignatura un vídeo explicativo existente en busca de simplificaciones y lo enriquecen con paradas de pensamiento específicas, correcciones y tareas de comprobación. Fundamentan sus decisiones didácticas.',
    variants:
      'Legetrick de papel cercano a lo analógico bajo el trípode de la tableta (toma única con voz propia, E 04); remezcla H5P de un vídeo existente con protocolo de errores; la IA como objeto de estudio (K 04): corregir disciplinariamente un guion explicativo generado por IA.',
    steps: [
      'Determinar el público objetivo (p. ej., la clase paralela) y el tropiezo de comprensión más frecuente del tema.',
      'Diseñar el guion / storyboard o, en la remezcla, revisar el vídeo de partida con una lista de control disciplinar.',
      'Diseñar las visualizaciones (tarjetas móviles, imagen de pizarra, diapositivas) de forma clara y reducida.',
      'Locutar libremente la pista explicativa o incorporar puntos de parada interactivos, indicaciones explicativas y preguntas de control.',
      'Probar el vídeo en la prueba entre pares y explicar brevemente de forma oral las decisiones didácticas.',
    ],
    example:
      'Matemáticas, curso 7 («ampliar y simplificar fracciones»): los tándems revisan un breve vídeo explicativo en línea, identifican una regla mnemotécnica engañosa y producen un Legetrick de papel mejorado de dos minutos con una tarea de parada de pensamiento.',
    subjectHints: {
      ma: 'Matemáticas: explicar los métodos de solución con material didáctico en lugar de una simple receta.',
      nw: 'Ciencias naturales: explicar la concepción del modelo y nombrar los límites del modelo.',
      inf: 'Informática: visualizar paso a paso un algoritmo (p. ej., un método de ordenación) en un ejemplo.',
      spr: 'Lenguas: preparar de forma ilustrativa, para quienes son menores, un fenómeno gramatical o un rasgo del tipo textual.',
    },
    tools: [
      'tarjetas móviles de papel + cámara de tableta o grabación de screencast',
      'herramientas de vídeo de aprendizaje interactivo (p. ej., H5P en la plataforma escolar)',
    ],
    productCriteria: [
      'Precisión disciplinar y explicación comprensible de los tropiezos típicos',
      'Hilo conductor claro y visualización reducida y favorable al aprendizaje',
      'Pista propia bien comprensible o paradas de pensamiento interactivas bien pensadas',
      'Reflexión fundamentada de la selección didáctica o de las correcciones',
    ],
    fbgCustomCriteria: [
      { id: 'pic_erkl_fachkorrektheit', label: 'corrección disciplinar, comprensibilidad y mejoras didácticas fundamentadas' },
    ],
  },
  stop: {
    title: 'Película stop-motion',
    shortDescription:
      'Se capturan fotogramas fijos paso a paso con figuras, objetos o plastilina y se montan en un cortometraje que hace comprensibles procesos disciplinares o narraciones.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Produce una película stop-motion (aprox. 60 segundos) sobre {T}. Elabora primero un guion gráfico, toma fotografías fijas con cámara estable, añade sonido o subtítulos si es necesario y documenta tu proceso de trabajo.',
    taskSie:
      'Planifique y realice una película stop-motion (aprox. 60 segundos) sobre {T}. Elabore previamente un guion gráfico, emplee fotografía cuadro a cuadro, movimiento y sonido de forma intencionada para la explicación disciplinar y documente su proceso de trabajo.',
    variants:
      'Con plastilina, papel, figuras u objetos cotidianos (respetuoso con la privacidad, sin rostros); individualmente como pieza explicativa breve o en equipo con aportaciones individuales documentadas.',
    steps: [
      'Aclarar la cuestión disciplinar, investigar contenidos y condensarlos en una secuencia narrativa o explicativa clara.',
      'Desarrollar un concepto, guion o storyboard con escenas, materiales y capa de texto o audio.',
      'Montar figuras y decorados, fijar la cámara y capturar fotogramas fijos con iluminación constante.',
      'Unir los fotogramas en una película y añadir si procede locución, música o subtítulos.',
      'Comprobar la exactitud disciplinar y claridad, presentar la película y reflexionar sobre ella con el storyboard y el material en bruto.',
    ],
    example:
      'Biología, curso 6 («El ciclo del agua»): en pequeños grupos representan evaporación, formación de nubes y precipitación con plastilina, papel y flechas, graban unos 60 segundos en stop-motion con la tableta y añaden locución.',
    subjectHints: {
      nw: 'Ciencias naturales: hacer visibles paso a paso procesos invisibles o lentos (ciclo del agua, división celular, estados de la materia).',
      gesch: 'Historia: animar mediante maquetas procesos históricos, migraciones o cambios de poder.',
      de: 'Alemán / Lenguas extranjeras: escenificar pasajes narrativos o poemas con figuras y locución.',
      ku: 'Arte: explorar deliberadamente el movimiento, la perspectiva, la secuencia de imágenes y la estética del material.',
    },
    tools: [
      'teléfono inteligente, tableta o cámara con soporte fijo',
      'aplicación de stop-motion / animación',
      'figuras, papel, plastilina o material de escenografía',
    ],
    sisterAppNote: 'Ayuda a planificar escenas, secuencias de fotogramas y locuciones antes del rodaje.',
    didacticWarning:
      'Asegurar soporte fijo de cámara e iluminación constante; verificar protección de datos, accesibilidad y opciones de exportación de las herramientas y ofrecer alternativas para alumnado sin dispositivo propio.',
    productCriteria: [
      'Exactitud disciplinar, exhaustividad y comprensibilidad de la explicación',
      'Combinación coherente de imagen y sonido',
      'Uso intencionado del movimiento, la perspectiva y la secuencia de imágenes',
      'Ejecución técnica adecuada y documentación del proceso (storyboard, material en bruto)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_stop_fachlichkeit', label: 'exactitud disciplinar, exhaustividad y comprensibilidad de la explicación' },
      { id: 'pic_stop_gestaltung', label: 'combinación coherente de imagen y sonido y uso intencionado del movimiento, la perspectiva y la secuencia' },
      { id: 'pic_stop_technik', label: 'ejecución técnica adecuada y documentación trazable del proceso (storyboard, material en bruto)' },
    ],
  },
  fors: {
    title: 'Proyecto de investigación',
    shortDescription:
      'El alumnado persigue una pregunta propia investigable mediante un experimento, una observación o una encuesta, evalúa datos propios y los presenta en el coloquio del póster científico.',
    mediaCompetence: 'Resolver problemas y actuar',
    taskDu:
      'Desarrollad una pregunta de investigación verificable sobre {T}, planificad un estudio propio (serie de mediciones, experimento, mapeo o encuesta), registrad los datos brutos y los pasos intermedios en el diario de investigación y presentad vuestros resultados junto con la crítica del método en un póster de investigación.',
    taskSie:
      'Desarrollen una pregunta de investigación precisa con hipótesis sobre {T}, realicen un estudio empírico o experimental propio, documenten los datos brutos y la metodología en el diario de investigación y defiendan sus resultados en el coloquio de pósteres.',
    variants:
      'Mininvestigación de dos sesiones dobles con instrumento de medición predefinido; coloquio en galería a imagen de las sesiones científicas de pósteres (5 min de presentación por póster + preguntas).',
    steps: [
      'Delimitar la observación y formular una pregunta de investigación verificable y una hipótesis (aprobación del hito por el docente).',
      'Planificar el diseño del estudio (control de variables, muestra, protección de datos en las encuestas).',
      'Recoger datos propios y asegurar continuamente los datos brutos y las desviaciones en el diario de investigación.',
      'Evaluar los datos gráfica / estadísticamente, contrastar la hipótesis y discutir críticamente las fuentes de error.',
      'Crear el póster científico y responder en el breve coloquio preguntas sobre la metodología.',
    ],
    example:
      'Geografía / Biología, curso 9: los grupos pequeños mapean el sellado del suelo, la temperatura superficial y las zonas de sombra en el recinto escolar, evalúan su serie de mediciones y presentan propuestas de desellado en el póster.',
    subjectHints: {
      nw: 'Ciencias naturales: serie de mediciones guiada por hipótesis con control de variables y análisis de errores.',
      gw: 'Geografía / Política / Economía: mapeo local, recuento de tráfico o encuesta breve anonimizada.',
      ma: 'Matemáticas: planificar una encuesta estadística, calcular valores característicos y contrastar críticamente las representaciones.',
      sem: 'Asignatura de seminario: diseño de investigación propedéutico como antesala o alternativa al trabajo monográfico.',
    },
    tools: [
      'instrumentos de medición / fichas de observación',
      'hoja de cálculo',
      'diario de investigación (cuaderno o digital)',
      'póster en papel o diseño digital',
    ],
    productCriteria: [
      'Pregunta de investigación precisa e investigable e hipótesis fundamentada',
      'Rigor metodológico en la recogida de datos y en la conducción del diario de investigación',
      'Evaluación, representación e interpretación comprensibles de los datos propios',
      'Discusión crítica de las fuentes de error y de los límites de la afirmación en el coloquio',
    ],
    didacticWarning:
      'En las encuestas, aclarar previamente anonimato, voluntariedad y autorización en el marco escolar: no recoger datos brutos con datos personales.',
  },
  samm: {
    title: 'Proyecto de colección',
    shortDescription:
      'El alumnado reúne durante un periodo definido hallazgos reales, fotos propias, documentos cotidianos o ejemplos lingüísticos, los sistematiza según criterios y los comenta disciplinariamente.',
    mediaCompetence: 'Buscar, procesar y conservar',
    taskDu:
      'Crea una colección comentada con 8 a 10 hallazgos, fotos o documentos cotidianos propios sobre {T}. Documenta lugar y fecha de hallazgo, ordena las entradas según criterios disciplinares elegidos por ti mismo y explica tu ordenación en una breve presentación de la colección.',
    taskSie:
      'Elaboren un compendio ordenado sistemáticamente y comentado disciplinariamente con 8 a 12 documentos auténticos sobre {T}. Documenten la procedencia y el contexto de cada documento, fundamenten sus criterios de clasificación y presenten oralmente algunas piezas seleccionadas.',
    variants:
      'Herbario fotográfico en lugar de arrancar plantas protegidas; caza de formas geométricas en el camino a la escuela; hallazgos lingüísticos y mediáticos de la propia vida diaria; carpeta analógica o libro electrónico digital.',
    steps: [
      'Acordar el objeto de la colección, el alcance (p. ej., 8-10 documentos), las reglas de protección de la naturaleza / derechos de autor y la ficha modelo.',
      'Localizar de forma autónoma los documentos en el entorno, fotografiarlos o asegurarlos con fecha / lugar.',
      'Inspección intermedia en clase: presentar los primeros 3 hallazgos y comprobar la determinación disciplinar.',
      'Ordenar el conjunto según categorías disciplinares generales y comentar cada entrada de forma autónoma.',
      'Presentar la colección en una exposición de clase o una breve presentación.',
    ],
    example:
      'Biología, curso 6: herbario fotográfico de árboles de hoja caduca autóctonos en el entorno escolar (hoja, corteza, ubicación, clave de determinación); las especies protegidas permanecen intactas en su lugar.',
    subjectHints: {
      bio: 'Biología: herbario fotográfico, protocolo de seres del suelo o formas de flor en el ciclo anual.',
      ek: 'Geografía: colección de rocas, fenómenos meteorológicos o huellas espaciales en el lugar de residencia.',
      ma: 'Matemáticas (desde primaria): reunir y analizar simetrías, desarrollos de cuerpos o diagramas cotidianos engañosos.',
      spr: 'Lenguas: colección de anglicismos, lenguaje publicitario, metáforas o ejemplos de multilingüismo de la vida cotidiana.',
      ku: 'Arte / Música: estructuras de superficie, diseño cotidiano o paisajes sonoros comentados (soundscape).',
    },
    tools: [
      'carpeta de colección / fichero (analógico)',
      'cámara para fotos propias del lugar',
      'opcionalmente una aplicación de libro electrónico o de tablón',
    ],
    productCriteria: [
      'Autenticidad y documentación completa de la procedencia (lugar, tiempo, contexto)',
      'Criterios de ordenación y clasificación con sentido disciplinar',
      'Corrección objetiva y autonomía de los comentarios sobre los objetos',
      'Preparación clara y breve presentación ilustrativa',
    ],
  },
  vers: {
    title: 'Protocolo experimental',
    shortDescription:
      'Un experimento abierto o semabierto se planifica y se realiza por cuenta propia en el aula especializada, se documenta con precisión y se evalúa respecto a las desviaciones de medición.',
    mediaCompetence: '—',
    taskDu:
      'Planifica un experimento adecuado para una cuestión de {T}, realízalo tras la autorización de seguridad y elabora un protocolo experimental completo: pregunta, hipótesis, esquema del montaje, observación / valores medidos, interpretación disciplinar y análisis crítico de errores.',
    taskSie:
      'Planifiquen un experimento con variables controladas para un problema de {T}, realícenlo tras la autorización de seguridad y redacten un protocolo experimental completo, incluida la evaluación de los datos medidos, la referencia al modelo y la discusión sistemática de errores.',
    variants:
      'En lugar del experimento-receta: caja misteriosa o pregunta-problema con libre elección de material de una bandeja preparada; para sustituir una prueba escrita, combinarlo con una breve conversación de evaluación junto al montaje experimental.',
    steps: [
      'Plantear la pregunta-problema y comentar las prescripciones de seguridad para aparatos o sustancias químicas.',
      'Bocetar el plan experimental y la conjetura (hipótesis); breve autorización de seguridad por el docente.',
      'Realizar el experimento en la práctica y anotar de inmediato los valores medidos o las observaciones reales (separar observación e interpretación).',
      'Redactar en presencia la evaluación, la ecuación de reacción / el diagrama y una discusión de errores realista.',
      'Opcionalmente, breve conversación de dos minutos en el puesto de trabajo para fundamentar el montaje experimental.',
    ],
    example:
      'Química / Ciencias naturales, curso 8: identificar sin ambigüedad tres detergentes domésticos blancos desconocidos mediante reacciones de detección elegidas por el propio alumnado y documentarlas sin lagunas.',
    subjectHints: {
      ch: 'Química: planificar de forma autónoma la identificación de sustancias, las condiciones de reacción o las reacciones de detección.',
      ph: 'Física: registrar curvas características, determinar el rendimiento y discutir las incertidumbres de medición.',
      bio: 'Biología: comprobar experimentalmente la actividad enzimática, los factores de la fotosíntesis o la fisiología sensorial.',
      tec: 'Tecnología: planificar y evaluar sistemáticamente pruebas de carga o de materiales.',
    },
    tools: [
      'material de experimentación en el aula especializada',
      'hoja de protocolo / cuaderno de laboratorio (analógico o tableta con foto de medición)',
    ],
    productCriteria: [
      'Planificación experimental orientada al objetivo (control de variables) e hipótesis fundamentada',
      'Experimentación práctica segura y cuidadosa',
      'Separación limpia entre observación / valores medidos e interpretación disciplinar',
      'Evaluación precisa en el lenguaje disciplinar y análisis de errores realista',
    ],
    didacticWarning:
      'Respetar la evaluación de riesgos y las reglas de seguridad del aula especializada: aprobar los planes experimentales propios del alumnado antes de empezar la realización.',
  },
  upc: {
    title: 'Suprareciclaje (upcycling) con tutoriales',
    shortDescription:
      'Un objeto cotidiano o material sobrante se repara o se revaloriza funcionalmente (upcycling); los tutoriales utilizados se examinan críticamente y el propio proceso de construcción se documenta.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Reparad o diseñad a partir de material viejo o sobrante existente un producto funcional adecuado a {T}. Examinad críticamente los tutoriales en línea utilizados respecto a su viabilidad, documentad vuestros pasos de construcción (incluidos los cambios de plan) con fotos y presentad la pieza y el proceso.',
    taskSie:
      'Desarrollen mediante reparación o suprareciclaje funcional, a partir de materiales existentes, un objeto sobre {T}. Valoren disciplinariamente los tutoriales empleados, documenten las decisiones de construcción y de adaptación en el diario de taller y presenten la pieza y el balance de sostenibilidad.',
    variants:
      'Variante inversa: elaborar, para la pieza de upcycling desarrollada por el propio grupo, una instrucción precisa paso a paso con ilustraciones para compañeros y compañeras.',
    steps: [
      'Examinar el material de partida o el objeto defectuoso y fijar el objetivo funcional o de diseño.',
      'Explorar técnicas adecuadas (si procede, con tutoriales de vídeo) y aclarar las necesidades de herramientas y seguridad.',
      'Elaborar el boceto de construcción y realizar la pieza en la práctica; registrar los obstáculos y los cambios de plan con fotos intermedias.',
      'Realizar la prueba de funcionalidad y valorar las instrucciones utilizadas (¿qué faltaba en el tutorial, qué se mejoró?).',
      'Mostrar la pieza física y reflexionar el camino de solución y el aprovechamiento de recursos.',
    ],
    example:
      'Tecnología / Arte, curso 7: de carcasas de chatarra electrónica, madera sobrante o tetrapaks surge un organizador de escritorio funcional o un portamodelos solar; documentado con 5 fotos del proceso y una crítica del tutorial de vídeo utilizado.',
    subjectHints: {
      tec: 'Tecnología / Manualidades: proyecto de reparación, construcción con materiales sobrantes y conocimiento de herramientas.',
      ku: 'Arte: diseño de producto y arte de objetos con materiales cotidianos y exigencia funcional.',
      nw: 'Ciencias naturales: probar en la práctica la economía circular, las propiedades de los materiales y el ahorro de recursos.',
      wi: 'Economía: estudiar la obsolescencia, la cultura de la reparación y la creación de valor en un objeto concreto.',
    },
    tools: [
      'herramientas en el aula / taller especializado y materiales sobrantes',
      'cámara para fotos del proceso (diario de taller)',
      'selección de tutoriales de vídeo revisados',
    ],
    productCriteria: [
      'Funcionalidad, estabilidad y esmero artesanal de la pieza',
      'Resolución autónoma de problemas ante obstáculos de material y de construcción',
      'Documentación del proceso expresiva (esbozo, estados intermedios, adaptaciones)',
      'Reflexión crítica de las instrucciones utilizadas y del aspecto de sostenibilidad',
    ],
    didacticWarning:
      'Respetar las reglas del taller y de protección en el trabajo: utilizar solo materiales sobrantes inofensivos y herramientas aprobadas bajo supervisión especializada.',
  },
  d3d: {
    title: 'Impresión 3D',
    shortDescription:
      'El alumnado diseña un modelo 3D digital en CAD a partir de un boceto a escala, lo prepara en un laminador para su impresión y reflexiona sobre su función y los límites del modelo.',
    mediaCompetence: 'Resolver problemas y actuar',
    taskDu:
      'Diseña un modelo 3D digital sobre {T}, registra requisitos y medidas en un boceto y prepara la impresión en el laminador. Comprueba el objeto impreso, mejóralo si es necesario y formula una crítica del modelo.',
    taskSie:
      'Planifique y diseñe un modelo 3D digital sobre {T} a partir de un boceto a escala, prepare la impresión como archivo STL en el laminador y documente las fases intermedias y optimizaciones. Concluya con un análisis de errores y una crítica del modelo.',
    variants:
      'Pieza funcional (tecnología/vida cotidiana) con iteración de prototipo o maqueta demostrativa disciplinar (biología/geografía); si no hay impresora en el centro, impresión mediante centro de recursos o evaluación del modelo CAD digital.',
    steps: [
      'Aclarar la cuestión disciplinar y registrar requisitos, escala y medidas en un boceto.',
      'Modelar las piezas en una aplicación CAD y exportarlas en formato STL.',
      'Configurar los parámetros de impresión en el laminador (soportes, relleno, tiempo) y llevar un registro de impresión.',
      'Imprimir el objeto (p. ej., PLA con FDM), realizar el posprocesado, comprobar el encaje e iterar si es necesario.',
      'Presentar el modelo, explicar las decisiones de diseño mediante bocetos y fases CAD y realizar una crítica del modelo.',
    ],
    example:
      'Biología, curso 8 («Célula humana a escala 1 : 10 000»): el alumnado esboza orgánulos con sus medidas, modela una maqueta abatible en CAD, la imprime con ajuste preciso y reflexiona sobre sus aciertos y simplificaciones.',
    subjectHints: {
      bio: 'Biología / Ciencias naturales: modelar en 3D estructuras muy pequeñas o de difícil acceso y examinar los límites del modelo.',
      ma: 'Matemáticas: calcular y comprobar en la práctica cuerpos geométricos, escalas, volúmenes y tolerancias.',
      tec: 'Tecnología: diseñar prototipos funcionales, probar su resistencia y optimizarlos en una segunda impresión.',
      inf: 'Informática: comprender el diseño paramétrico y la cadena de fabricación digital (CAD → STL → laminador → G-code).',
      ek: 'Geografía / Historia: reconstruir a escala modelos de relieve, estructuras de asentamiento o edificios históricos.',
    },
    tools: [
      'aplicación CAD (en navegador o paramétrica)',
      'software laminador (slicer)',
      'impresora 3D FDM y filamento PLA (o entidad colaboradora / centro de recursos)',
    ],
    didacticWarning:
      'Planificar con antelación los tiempos de impresión, ventilar bien el aula y no tocar piezas calientes; en herramientas CAD en línea respetar la protección de datos y cuentas escolares y asignar piezas propias en trabajo grupal.',
    productCriteria: [
      'Exactitud disciplinar, valor explicativo del modelo así como escala y medidas',
      'Encaje, imprimibilidad y funcionalidad para su fin y público objetivo',
      'Ejecución cuidadosa y posprocesado',
      'Documentación trazable del proceso (bocetos, fases CAD, registros de impresión) y crítica del modelo',
    ],
    fbgCustomCriteria: [
      { id: 'pic_d3d_modell', label: 'exactitud disciplinar, valor explicativo del modelo así como escala, medidas y encaje' },
      { id: 'pic_d3d_fertigung', label: 'imprimibilidad, funcionalidad y ejecución cuidadosa o posprocesado' },
      { id: 'pic_d3d_reflexion', label: 'planificación trazable (bocetos, fases CAD, registros de impresión), análisis de errores y crítica del modelo' },
    ],
  },
  prak: {
    title: 'Informe digital de prácticas',
    shortDescription:
      'El alumnado documenta sus prácticas en empresa de forma estructurada con elementos de texto, foto o audio y reflexiona continuamente sobre sus experiencias para la orientación profesional.',
    mediaCompetence: 'Analizar y reflexionar',
    taskDu:
      'Documenta tus prácticas en empresa sobre {T} en una estructura digital acordada: anota tus expectativas previas, registra actividades y descubrimientos del ámbito profesional (p. ej., con audio ou fotos conformes a la protección de datos) y reflexiona al final sobre tu orientación profesional.',
    taskSie:
      'Documente sus prácticas sobre {T} en un repositorio digital estructurado o un portafolio: formule sus expectativas previas, registre las actividades desempeñadas y el ámbito profesional respetando la protección de datos de la empresa y reflexione sobre sus aprendizajes para la orientación profesional.',
    variants:
      'Como portafolio continuo a lo largo de varios cursos y prácticas; prescindir de evaluar el esfuerzo estético o técnico en favor de la profundidad reflexiva.',
    steps: [
      'Aclarar la estructura y la rúbrica de evaluación y registrar expectativas y metas personales antes de iniciar las prácticas.',
      'Registrar de forma continua actividades, flujos de trabajo y experiencias durante las prácticas.',
      'Elaborar una visión del ámbito profesional (tareas, requisitos, vías formativas) con texto, audio o fotos conformes a la protección de datos.',
      'Contrastar expectativas y experiencias reales y reflexionar sobre las implicaciones para la propia orientación profesional.',
      'Entregar el informe digital a través de la plataforma escolar y utilizarlo en la entrevista de orientación o balance.',
    ],
    example:
      'Orientación profesional / Política y Economía, curso 9: antes de las prácticas de dos semanas, el alumnado graba sus expectativas en un breve audio, elabora registros diarios con fotos conformes del puesto o resultado y cierra con una ficha profesional, reflexión y perspectiva.',
    subjectHints: {
      pw: 'Política y Economía / Economía: situar con rigor ámbitos profesionales, procesos empresariales y vías de formación.',
      de: 'Alemán: separar lingüísticamente con claridad los informes objetivos de actividad de los pasajes reflexivos.',
      gl: 'Ciencias Sociales / Orientación: comparar experiencias a lo largo de varios cursos y documentar la evolución personal.',
    },
    tools: [
      'procesador de textos o herramienta de portafolio digital (p. ej., LibreOffice, Word, OneNote)',
      'plataforma educativa escolar (p. ej., Moodle) para entrega protegida',
      'opcionalmente función de audio o cámara para evidencias conformes a la protección de datos',
    ],
    didacticWarning:
      'Cumplir estrictamente las normas de protección de datos de la empresa (sin secretos comerciales ni fotos no autorizadas de personas); no anteponer el esfuerzo de diseño o técnico a la reflexión disciplinar.',
    productCriteria: [
      'Exhaustividad, rigor y estructura clara de la documentación',
      'Descripción comprensible de las actividades y del ámbito profesional',
      'Respeto riguroso de la protección de datos (datos de la empresa, fotos de personas)',
      'Calidad de la reflexión personal y vínculo con la orientación profesional',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prak_doku', label: 'exhaustividad, rigor y estructura clara de la documentación' },
      { id: 'pic_prak_inhalt', label: 'descripción comprensible de las actividades y del ámbito profesional respetando la protección de datos' },
      { id: 'pic_prak_reflexion', label: 'calidad de la reflexión personal y conexión entre experiencias de prácticas y orientación profesional' },
    ],
  },
  port: {
    title: 'Portafolio digital',
    shortDescription:
      'El alumnado reúne a lo largo de una unidad didáctica productos de trabajo seleccionados, borradores intermedios y reflexiones y explica su progreso de competencias en una breve conversación de portafolio.',
    mediaCompetence: 'Analizar y reflexionar',
    taskDu:
      'Compón para {T} un portafolio con tres documentos de trabajo seleccionados (p. ej., un borrador revisado, un producto clave logrado y una profundización). Fundamenta para cada documento tu progreso de aprendizaje y presenta tu portafolio en una breve conversación de aprendizaje.',
    taskSie:
      'Creen para {T} un portafolio curado con tres documentos de desempeño expresivos, incluido un paso de revisión documentado. Reflexionen su adquisición de competencias guiándose por criterios y expliquen su selección en la conversación final de portafolio.',
    variants:
      'En la escuela primaria también como carpeta de portafolio analógica con códigos QR de audio o inserts fotográficos; en la clase de educación física como portafolio de entrenamiento y de movimiento.',
    steps: [
      'Revelar al inicio los objetivos de competencia de la unidad, los documentos obligatorios y opcionales y las preguntas guía para la reflexión.',
      'Durante la unidad, recoger continuamente los resultados de trabajo, los esbozos y las notas de retroalimentación.',
      'Control intermedio con retroalimentación de pares o del docente sobre un borrador documentado.',
      'Curar los mejores documentos, hacer visible la revisión (antes-después) y redactar la reflexión final.',
      'Realizar una breve conversación de portafolio (5-8 minutos) a partir de un documento prioritario elegido libremente.',
    ],
    example:
      'Matemáticas, curso 6 («cuerpos y desarrollos: diseño de envases»): el portafolio reúne el primer esbozo, el cálculo de superficies con el error de medición corregido, fotos del modelo construido y una conversación final de cinco minutos.',
    subjectHints: {
      de: 'Alemán: portafolio de escritura o de lectura con borrador inicial, retroalimentación entre pares y versión final.',
      fs: 'Lenguas extranjeras: dossier en el sentido del Portfolio Europeo de las Lenguas (audio + texto + reflexión).',
      ma: 'Matemáticas: portafolio de resolución de problemas con caminos equivocados documentados y estrategias de solución.',
      ku: 'Arte: carpeta del proceso creativo desde el primer esbozo de idea hasta la obra terminada.',
      sp: 'Educación física: portafolio de entrenamiento sobre resistencia, elemento de gimnasia o táctica de juego.',
    },
    tools: [
      'función de e-portafolio / cuaderno de la plataforma escolar',
      'aplicación de libro electrónico o de presentación',
      'alternativamente carpeta de colección analógica',
    ],
    productCriteria: [
      'Selección expresiva y fundamentada de los documentos de trabajo',
      'Progreso de revisión y de aprendizaje visible (comparación antes-después)',
      'Profundidad y honestidad de la reflexión sobre el proceso disciplinar',
      'Estructura multimedia clara y conversación de portafolio convincente',
    ],
    fbgCustomCriteria: [
      { id: 'pic_port_belegauswahl', label: 'selección fundamentada de documentos de trabajo expresivos y progreso de aprendizaje visible' },
      { id: 'pic_port_reflexion', label: 'reflexión diferenciada del proceso y conversación de portafolio segura' },
    ],
  },
  mmp: {
    title: 'Presentación multimedia',
    shortDescription:
      'Conferencia disciplinar orientada a un problema con medios visuales deliberadamente reducidos, demostración o visualización de datos, acoplada a una conversación disciplinar posterior (coloquio).',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Mantén (o mantened) una presentación orientada a preguntas guía (6 a 10 minutos) sobre {T}. Utiliza medios ilustrativos, no saturados de texto, como apoyo de tu exposición libre y responde en el coloquio posterior a preguntas de profundización.',
    taskSie:
      'Mantengan una presentación orientada a preguntas guía (8 a 12 minutos) sobre {T} con medios visuales funcionalmente reducidos. Tomen posición con fundamentos respecto a la pregunta guía y defiendan sus resultados en el coloquio disciplinar posterior.',
    variants:
      'Formato Pecha Kucha (p. ej., 12 imágenes de 20 segundos para una concentración estricta en lugar de diapositivas de texto); en el bachillerato alemán como entrenamiento específico para el examen de presentación del Abitur.',
    steps: [
      'Formular una pregunta guía con carga problemática en lugar de un simple tema de panorama y obtener su aprobación.',
      'Investigar los contenidos disciplinares, comprobar las fuentes y diseñar un arco argumental claro.',
      'Diseñar los medios de forma funcional (diagramas, esbozos, imágenes clave en lugar de muros de texto leídos) y asegurar el handout / la hoja de fuentes.',
      'Ensayar la exposición libre con control del tiempo; en el trabajo grupal, asignar claramente las áreas de responsabilidad individuales.',
      'Realizar la presentación y conectar un coloquio breve y preparado con preguntas de transferencia.',
    ],
    example:
      'Historia / Política, curso 10: presentación de preguntas guía (8 min de exposición + 5 min de coloquio) con un máximo de 6 diapositivas visuales de fuentes; la contribución propia se muestra sobre todo en las respuestas del coloquio.',
    subjectHints: {
      all: 'Utilizable en todas las asignaturas desde el curso 4; decisivo es una pregunta guía auténtica más un coloquio en lugar de una simple exposición tipo Wikipedia.',
      gw: 'Ciencias sociales y asignatura de seminario: preparación del examen de presentación y del coloquio.',
    },
    tools: [
      'software de presentación, cámara de documentos o pizarra / papelógrafo',
      'fichas de palabras clave y hoja de fuentes',
    ],
    productCriteria: [
      'Pregunta guía clara, penetración disciplinar y conclusión fundamentada',
      'Reducción con sentido y fuerza expresiva de los medios empleados',
      'Exposición libre centrada en el destinatario y gestión del tiempo coherente',
      'Seguridad disciplinar ante preguntas de profundización y de transferencia en el coloquio',
    ],
  },
  mind: {
    title: 'Mapas mentales interactivos',
    shortDescription:
      'Las relaciones complejas se estructuran y se interconectan en un mapa mental o conceptual digital (con relaciones de efecto rotuladas y pruebas mediáticas) y se defienden oralmente.',
    mediaCompetence: 'Buscar, procesar y conservar',
    taskDu:
      'Crea para {T} un mapa conceptual o mental estructurado con al menos 15 términos disciplinares centrales, flechas de conexión claramente rotuladas («conduce a», «inhibe», «justifica») y ejemplos seleccionados. Explica en la breve conversación tres relaciones de efecto centrales.',
    taskSie:
      'Desarrollen para {T} un mapa conceptual enriquecido con medios y con relaciones precisamente nombradas entre los términos disciplinares. Expliquen y defiendan en el breve coloquio posterior cadenas de causa-efecto seleccionadas y límites del sistema.',
    variants:
      'Mapa antes-después (crear la red de conocimientos al inicio de la unidad, ampliarla con colores al final y reflexionar el progreso de aprendizaje); analógico con fichas de moderación sobre cartón.',
    steps: [
      'Aclarar la diferencia: mapa mental jerárquico (conceptos generales / subordinados) frente a mapa conceptual interconectado (flechas de relación rotuladas).',
      'Recopilar los conceptos clave, ponderarlos y ordenarlos en una estructura superior.',
      'Trazar conexiones cruzadas, rotular las relaciones con precisión y adjuntar pruebas mediáticas seleccionadas (gráfico, fuente, sonido breve).',
      'Comprobar la estructura en cuanto a claridad y asegurar / exportar el archivo en local.',
      'En la breve conversación (3-5 min) explicar de forma espontánea y disciplinar nodos y conexiones cruzadas seleccionados.',
    ],
    example:
      'Biología / Geografía, curso 8 («ciclo del carbono y cambio climático»): el alumnado interconecta reservorios, flujos e intervenciones humanas con flechas rotuladas y explica en la breve conversación qué cambia si falla un sumidero.',
    subjectHints: {
      nw: 'Ciencias naturales: interconectar ciclos de sustancias, circuitos de regulación o cadenas de transformación de energía.',
      gw: 'Historia / Política / Economía: entramados causales, órganos constitucionales o ciclo económico.',
      de: 'Alemán / Lenguas extranjeras: constelación de personajes (sociograma) con citas textuales en las flechas de conexión.',
      inf: 'Informática: visualizar la arquitectura del sistema o una antesala del diagrama de clases.',
    },
    tools: [
      'aplicación de mapas mentales / conceptuales (con exportación local) o tablón digital',
      'alternativamente fichas de moderación sobre cartón de póster',
    ],
    productCriteria: [
      'Corrección disciplinar y exhaustividad de los conceptos clave seleccionados',
      'Fuerza expresiva y precisión de las conexiones cruzadas rotuladas',
      'Jerarquía clara y empleo funcional de medios / pruebas complementarios',
      'Explicación oral segura de las conexiones preguntadas de forma espontánea',
    ],
    fbgCustomCriteria: [
      { id: 'pic_mind_erlaeuterung', label: 'rotulado disciplinariamente preciso de las relaciones y explicación oral coherente' },
    ],
  },
  scr: {
    title: 'Productos de aprendizaje animados con programación por bloques',
    shortDescription:
      'Con programación visual por bloques (p. ej., Scratch, Snap!), el alumnado diseña una simulación interactiva, un quiz de aprendizaje o una escena animada sobre un contenido disciplinar y explica su código.',
    mediaCompetence: 'Resolver problemas y actuar',
    taskDu:
      'Programad con un lenguaje de bloques una pequeña simulación interactiva, un quiz o una escena animada sobre {T}. Documentad brevemente vuestra idea de programa y explicad en una demostración en vivo (o en un screencast breve) tanto el contenido disciplinar como vuestra estructura de código.',
    taskSie:
      'Desarrollen en un entorno de programación por bloques una simulación interactiva o una visualización sobre {T}. Expliquen en una demostración en vivo la modelización disciplinar y las estructuras de control algorítmicas empleadas.',
    variants:
      'Remezcla semiaierta: el docente proporciona un proyecto inicial a medio hacer, que el alumnado amplía y depura disciplinariamente; reduce considerablemente la barrera de entrada fuera de la clase de informática.',
    steps: [
      'Descomponer el desarrollo disciplinar o el diálogo en estados, eventos y condiciones (diagrama de flujo en papel).',
      'Diseñar personajes / escenografías o abrir el proyecto inicial.',
      'Implementar el control con bucles, bifurcaciones, variables o mensajes paso a paso.',
      'Prueba de funcionamiento / de juego mutua por el tándem vecino (ronda de depuración).',
      'Entregar el archivo del proyecto y explicar o ajustar en la demostración una pequeña parte del código en vivo.',
    ],
    example:
      'Física / Informática, curso 7: simulación interactiva de la distancia de frenado en calzada seca frente a mojada con deslizador de velocidad; en la breve conversación el alumnado explica la variable y el bloque de fórmula.',
    subjectHints: {
      inf: 'Informática: demostrar el control por eventos, los bucles, las condiciones y las variables en un proyecto propio.',
      ma: 'Matemáticas: programar un sistema de coordenadas, un simulador de experimentos aleatorios o un dibujador de polígonos.',
      nw: 'Ciencias naturales: simulación sencilla de estados (estados de agregación, depredador-presa, quiz de circuitos).',
      spr: 'Lenguas (desde el curso 4): diálogo interactivo entre dos personajes con bifurcaciones de selección en la lengua meta.',
    },
    tools: [
      'entorno de programación por bloques (p. ej., Scratch / Snap! en el navegador o sin conexión)',
      'esbozo de flujo en papel',
    ],
    productCriteria: [
      'Representación o modelización disciplinariamente correcta del tema',
      'Funcionamiento fiable del programa y estructura de bloques clara',
      'Empleo adecuado de los bloques algorítmicos (bucles, condiciones, variables)',
      'Explicación autónoma de la lógica de programación en la demostración',
    ],
  },
  vr: {
    title: 'Recorridos virtuales',
    shortDescription:
      'Un espacio real, un escenario histórico o un modelo transitable se comisaria como recorrido interactivo por estaciones (exposición clicable, mapa o vista de 360°) con puntos de información.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Comisariad (o comisaria) un recorrido interactivo sobre {T} con 5 a 8 estaciones vinculadas (p. ej., como presentación clicable de plano / mapa o como escena de 360°). Colocad en cada estación textos informativos precisos, audio-guías propios o imágenes de fuentes y guiad al público en vivo por estaciones seleccionadas.',
    taskSie:
      'Conciban una exposición virtual o un recorrido interactivo sobre {T} con 6 a 8 estaciones comisariadas. Combinen la orientación espacial con textos informativos documentados, fuentes y comentarios de audio propios y guíen de manera ejemplar por la exposición.',
    variants:
      'Pobre en tecnología y respetuoso con la protección de datos: presentación de diapositivas interactiva con plano / mapa de situación con enlaces (sin cuenta especial de VR) o exposición real en el pasillo escolar con audio-guías disponibles en local.',
    steps: [
      'Diseñar juntos el concepto de la exposición, la pregunta guía y el plan de espacios / estaciones y repartirlo en el equipo.',
      'Investigar para cada estación fuentes, imágenes (fotos propias o fondos de dominio público) y hechos disciplinares.',
      'Escribir textos de exposición breves y concisos y grabar al menos dos pistas explicativas de audio propias.',
      'Enlazar las estaciones, probar la navegación y completar el listado de fuentes.',
      'Vernissage en clase: visita guiada en vivo por el recorrido con preguntas.',
    ],
    example:
      'Historia / Arte, curso 9: exposición virtual sobre construcciones o lugares de memoria de la propia ciudad; desde un plano de la ciudad clicable se abren fotos propias, informaciones comparativas históricas y audio-guías locutados de dos minutos.',
    subjectHints: {
      gesch: 'Historia: lugar de memoria virtual o espacio museístico con piezas de fuente comentadas.',
      ek: 'Geografía: mapa de excursión interactivo con fotos del lugar y análisis espaciales.',
      ku: 'Arte: muestra comisariada de obras de una época o de trabajos propios del alumnado con comentario de audio.',
      bio: 'Biología: «viaje a través de la célula / del corazón» como recorrido funcional clicable.',
      fs: 'Lenguas extranjeras: visita guiada / audio-guía por un lugar de la lengua meta.',
    },
    tools: [
      'programa de presentación con enlaces internos entre diapositivas (navegación por plano)',
      'herramientas interactivas de imagen / 360° (H5P Virtual Tour)',
      'grabación de audio para pistas de guía propias',
    ],
    productCriteria: [
      'Investigación fundamentada, profundidad disciplinar y citas de imágenes / fuentes correctas',
      'Hilo conductor del concepto de exposición y navegación intuitiva',
      'Integración coherente de textos, gráficos o audio-guías propios',
      'Visita guiada en vivo competente y respuesta a las preguntas del público',
    ],
  },
  szen: {
    title: 'Interpretación escénica',
    shortDescription:
      'Textos, conflictos históricos o situaciones sociales se interpretan corporalmente mediante imágenes fijas, biografías de personajes y juego escénico, y se fundamentan después en el texto.',
    mediaCompetence: '—',
    taskDu:
      'Elaborad para {T} una interpretación escénica (p. ej., secuencia de escenas con imágenes fijas congeladas o voces interiores). Escribid antes una breve biografía de personaje con citas del texto, representad vuestra escena y fundamentad en la conversación posterior vuestras decisiones de postura, espacio y expresión.',
    taskSie:
      'Desarrollen para {T} una interpretación escénica con un empleo dirigido de medios teatrales (constelación espacial, postura corporal, entonación, atrezo). Documenten sus enfoques interpretativos en un breve esbozo de dirección / personaje y explíquenlos en la conversación de evaluación posterior.',
    variants:
      'Para sustituir una prueba escrita («documentar y presentar»), recoger necesariamente la biografía escrita del personaje o el esbozo de dirección con citas del texto como parte de la documentación.',
    steps: [
      'Leer con atención el pasaje o la situación de conflicto y marcar lagunas, relaciones de poder y objetivos de los personajes.',
      'Redactar una breve biografía escrita del personaje o un esbozo de dirección con disposición espacial y citas clave.',
      'Ensayar posturas corporales, distancias, direcciones de la mirada, transiciones y un atrezo reducido.',
      'Representar la escena en vivo ante el grupo de aprendizaje.',
      'Conversación de evaluación (si procede, «interrogatorio en el rol / silla caliente»): documentar las decisiones de representación en el texto.',
    ],
    example:
      'Alemán / Juego dramático, curso 8: los grupos representan el punto de giro de una novela en tres imágenes fijas comentadas con subtextos hablados y entregan su esbozo de dirección y de citas de una página.',
    subjectHints: {
      de: 'Alemán: hacer visibles los conflictos internos y las relaciones entre personajes en el drama, la épica o la balada.',
      ds: 'Juego dramático: emplear el espacio, la tensión corporal, el estatus y el tempo como portadores de significado.',
      fs: 'Lenguas extranjeras: adaptación escénica de diálogos en la lengua meta.',
      we: 'Religión / Valores y Normas: explorar conflictos éticos y cambios de perspectiva mediante imágenes fijas y la «silla caliente».',
    },
    tools: [
      'espacio de juego libre en el aula',
      'atrezo comedido',
      'esbozo escrito de personaje / dirección como documentación',
    ],
    productCriteria: [
      'Profundidad disciplinar o cercanía al texto de la interpretación elaborada',
      'Empleo preciso de la postura corporal, la mímica, la voz y las distancias espaciales',
      'Estructura dramatúrgica clara de la escena',
      'Esbozo de dirección escrito convincente y fundamentación en la conversación posterior',
    ],
    fbgCustomCriteria: [
      { id: 'pic_szen_deutung', label: 'fundamentación comprensible de la interpretación textual o disciplinar en la conversación de reflexión' },
    ],
  },
  chal: {
    title: 'Retos (challenges)',
    shortDescription:
      'Tareas de reto graduadas, orientadas a la acción y a la resolución de problemas, en varios niveles: desde la destreza básica, pasando por la aplicación creativa, hasta el diseño de un reto propio.',
    mediaCompetence: 'Resolver problemas y actuar',
    taskDu:
      'Supera (o supera en equipo) el reto graduado sobre {T}: nivel 1 (mostrar con seguridad la destreza básica), nivel 2 (aplicación en una condición modificada) y nivel 3 (diseñar un reto propio resoluble con pista de solución para otro equipo y someterlo a su validación).',
    taskSie:
      'Superen el reto de resolución de problemas graduado en tres niveles sobre {T} (prueba básica, transferencia bajo condiciones secundarias así como concepción y ensayo de una tarea de reto propia) y expliquen brevemente su estrategia de solución.',
    variants:
      'Educación física: fichero de retos de coordinación o acrobacia; física / tecnología: reto de construcción (p. ej., puente de papel con capacidad de carga mínima); matemáticas / informática: relevo de enigmas o de depuración; lenguas: microretos de expresión oral.',
    steps: [
      'Proporcionar tarjetas de reto graduadas (nivel 1 a 3) con criterios de éxito claros y reglas de seguridad.',
      'El alumnado prueba los niveles 1 y 2 en presencia y hace validar brevemente los niveles superados o los documenta con un clip breve / esbozo.',
      'En el nivel 3, el alumnado diseña un reto adicional propio, disciplinariamente adecuado, incluida la solución.',
      'Los equipos intercambian entre sí sus retos de nivel 3 y los ponen a prueba.',
      'Breve reflexión relámpago: ¿qué estrategia llevó al objetivo y dónde estuvo el mayor obstáculo?',
    ],
    example:
      'Física / Tecnología, curso 6 («estática»): construir en 45 minutos, con 10 hojas de papel reciclado y cinta adhesiva, un puente con una luz de 40 cm (nivel 1: aguanta 200 g; nivel 2: aguanta 500 g; nivel 3: explicar disciplinariamente en el esbozo el curso de las fuerzas).',
    subjectHints: {
      sp: 'Educación física: retos graduados de movimiento, gimnasia o equipo con rasgos de ejecución claros.',
      ma: 'Matemáticas: estaciones graduadas de enigmas, estimaciones y fundamentación en presencia.',
      nw: 'Ciencias naturales / Tecnología: reto de construcción o experimentación con material limitado.',
      inf: 'Informática: enigmas de código graduados (capture the bug / niveles de algoritmia).',
    },
    tools: [
      'tarjetas de reto graduadas con campo de sello / validación (analógico)',
      'material del aula especializada o de educación física',
    ],
    productCriteria: [
      'Superación segura de las exigencias disciplinares o motoras en los niveles',
      'Camino de solución sistemático y aprovechamiento productivo de los intentos fallidos',
      'Calidad disciplinar y resolubilidad del reto de nivel 3 diseñado por el propio alumnado',
      'Breve y certera explicación de la propia estrategia',
    ],
    fbgCustomCriteria: [
      { id: 'pic_chal_levels', label: 'adecuación disciplinar de los enfoques y resolución comprensible de las tareas de reto graduadas' },
      { id: 'pic_chal_strategie', label: 'camino de solución comprensible y adaptación ingeniosa tras los intentos fallidos' },
      { id: 'pic_chal_eigene_aufgabe', label: 'calidad y resolubilidad del reto de transferencia desarrollado por el propio alumnado' },
      { id: 'pic_chal_kooperation', label: 'cooperación justa y colaborativa en el equipo' },
    ],
  },
  deb: {
    title: 'Debate',
    shortDescription:
      'Disputa oral estructurada de opiniones sobre una pregunta de decisión precisa, con tiempos de palabra claros, roles (a favor / en contra) y evaluación guiada por criterios.',
    mediaCompetence: 'Comunicar y cooperar',
    taskDu:
      'Preparaos con fichas de argumentos para ambas posiciones (a favor y en contra) para una cuestión polémica sobre {T}. La posición a defender se asigna poco antes del inicio; aportad vuestros argumentos en la ronda de apertura, la discusión libre y la ronda final y entregad también vuestras fichas de preparación.',
    taskSie:
      'Elaboren para ambas posiciones (a favor y en contra) de una cuestión polémica sobre {T} un dossier argumental documentado. Defiendan la posición asignada siguiendo las reglas en el discurso de apertura, la discusión y la palabra final y entreguen su dossier como parte documental.',
    variants:
      'Desarrollo inspirado en «Jugend debattiert» (2 a favor frente a 2 en contra, 12-24 min); debate fishbowl con silla de relevo; inglés: parliamentary debate; para sustituir una prueba escrita, recoger la hoja de argumentación bilateral como documentación escrita.',
    steps: [
      'Formular una pregunta polémica precisa de medida (p. ej., «¿debería introducirse … en nuestra escuela / en nuestro Land?»).',
      'Preparar ambas posiciones: asegurar hechos, ejemplos, intereses y posibles objeciones en fichas a favor / en contra.',
      'Opcionalmente, utilizar la IA como compañera de contraste (K 03) en la preparación para poner a prueba los contraargumentos.',
      'Asignar las posiciones poco antes del inicio del debate y realizarlo con ventanas de tiempo fijas (apertura, discusión libre, palabra final).',
      'Los tándems de observadores dan retroalimentación guiada por criterios (se evalúa el desempeño en el debate, no la opinión política personal).',
    ],
    example:
      'Biología / Valores y Normas, curso 10 («¿debería autorizarse el uso de la tijera génica CRISPR/Cas en la agricultura europea?»), preparado con hoja de datos bilateral y debatido en grupos de cuatro.',
    subjectHints: {
      de: 'Alemán: argumentación oral, conexión con quienes hablaron antes y palabra final precisa.',
      pol: 'Política / Política y Economía: negociar de forma multiperspectiva cuestiones legislativas o municipales actuales.',
      nw: 'Biología / Química / Física: competencia de valoración sobre cuestiones de energía, medioambiente o bioética.',
      we: 'Religión / Valores y Normas: dirimir controversias éticas de forma justa y fundamentada.',
      inf: 'Informática: cuestiones polémicas sobre protección de datos, uso de la IA y regulación de plataformas.',
      fs: 'Lenguas extranjeras: debate estructurado en el aula con andamiaje de recursos lingüísticos.',
    },
    tools: [
      'fichas de preparación a favor / en contra (como prueba documental escrita)',
      'tarjeta de tiempo / temporizador',
      'ficha de observación para compañeros y compañeras',
    ],
    productCriteria: [
      'Conocimiento convincente de la materia y pruebas disciplinares concretas',
      'Expresión clara y centrada en el destinatario',
      'Capacidad conversacional: escucha exacta y respuesta directa a los contraargumentos',
      'Fuerza de persuasión mediante la ponderación y una palabra final que sopesa',
    ],
  },
  mod: {
    title: 'Moderación',
    shortDescription:
      'El alumnado prepara una ronda de discusión disciplinar, una simulación de mesa redonda o una fase de evaluación con guía, conduce la conversación de forma neutral y sintetiza los resultados.',
    mediaCompetence: 'Comunicar y cooperar',
    taskDu:
      'Prepara una guía de moderación para una conversación disciplinar de 12 a 15 minutos sobre {T} (impulso de entrada, preguntas abiertas centrales, impulsos de profundización, plan de tiempos). Conduce activando la ronda de conversación en clase, registra visiblemente los resultados centrales y resume el consenso y los puntos en disputa.',
    taskSie:
      'Conciban una guía de moderación estructurada para una discusión de panel o de grupo de trabajo de 15 minutos sobre {T}. Conduzcan la conversación con conocimiento de causa y de forma imparcial, conecten de forma espontánea las intervenciones y aseguren una conclusión de resultados precisa.',
    variants:
      'Combinación con un juego de rol (una persona modera la tertulia, tres personas representan roles de actores); moderación de una fase de resultados y de pizarra en la clase de la asignatura.',
    steps: [
      'Elaborar la controversia temática y las perspectivas implicadas.',
      'Crear un plan de moderación escrito: apertura, preguntas abiertas, transiciones, reserva de tiempo y forma de registro.',
      'Conducir en vivo la ronda de conversación: equilibrar los turnos de palabra, profundizar disciplinariamente ante dudas y limitar amablemente las digresiones.',
      'Sintetizar los resultados intermedios y finales en la pizarra / el tablero y nombrar con precisión los puntos abiertos en disputa.',
      'Entregar el plan de moderación y reflexionar brevemente el desarrollo.',
    ],
    example:
      'Política y Economía, curso 10: una estudiante modera una mesa redonda de 15 minutos sobre la transición de la movilidad entre planificación urbana, comercio minorista, consejo juvenil y asociación ecologista, a partir de su guía de moderación entregada.',
    subjectHints: {
      de: 'Alemán: conducir conversaciones, enlazar intervenciones de forma estructurada y resumir.',
      pol: 'Política / Economía: moderar una mesa redonda o un diálogo ciudadano sobre conflictos de intereses.',
      fs: 'Lenguas extranjeras: moderación de un panel con recursos lingüísticos dirigidos para conducir la conversación.',
      sem: 'Asignatura de seminario: dirección de coloquios y discusiones sobre ponencias científicas.',
    },
    tools: [
      'guía de moderación escrita / fichas de moderación',
      'pizarra, papelógrafo o tablón para asegurar los resultados',
    ],
    productCriteria: [
      'Guía de moderación escrita bien pensada con preguntas guía abiertas',
      'Apertura con conocimiento de causa y estructuración clara de la conversación',
      'Inclusión activadora y equilibrada de todas las personas participantes',
      'Profundización disciplinar espontánea y síntesis precisa de los resultados',
    ],
    sisterAppNote: 'Apoya la construcción de guías de moderación y bloques de tiempo.',
  },
  modl: {
    title: 'Presentación de un modelo',
    shortDescription:
      'El alumnado desarrolla un modelo físico ilustrativo / funcional o un modelo 3D digital sobre un hecho, lo presenta y reflexiona expresamente los límites del modelo.',
    mediaCompetence: 'Producir y presentar',
    taskDu:
      'Diseña y construye (o construid) un modelo estructural o funcional ilustrativo sobre {T} a partir de un esbozo de construcción rotulado. Presentad el modelo en cinco minutos y explicad exactamente qué propiedades del original reproduce bien el modelo, y dónde están sus límites.',
    taskSie:
      'Construyan un modelo físico o digital sobre {T} a partir de un esbozo de planificación documentado. Expliquen en una presentación de cinco minutos las analogías funcionales o estructurales con el original y valoren sistemáticamente los límites del modelo.',
    variants:
      'Materiales cotidianos sencillos en una caja de zapatos (no valorar cajas de manualidades caras); modelo 3D / CAD digital; en Alemán / juego dramático como modelo de escenografía para una escena dramática.',
    steps: [
      'Analizar el objeto original: ¿qué estructuras o funciones debe hacer visibles el modelo (y cuáles se omiten deliberadamente)?',
      'Crear el esbozo de construcción con leyenda y lista de materiales.',
      'Construir el modelo con materiales cotidianos sencillos (o en el editor 3D).',
      'Preparar la crítica del modelo: ¿qué coincide con la realidad (p. ej., la estructura) y qué se desvía (p. ej., escala, material, velocidad)?',
      'Mostrar el modelo, entregar la leyenda / el esbozo y responder preguntas de transferencia sobre su funcionamiento.',
    ],
    example:
      'Biología, curso 7 («respiración diafragmática»): modelo funcional con vaso, globos y pajita; en la breve conversación el alumno o la alumna explica las presiones y el límite del modelo (vaso rígido en lugar de caja torácica móvil).',
    subjectHints: {
      bio: 'Biología: modelo funcional de una articulación, el pulmón, el ojo o la estructura celular con crítica explícita del modelo.',
      ph: 'Física / Química: modelo de partículas, de circuito, de planetas o de moléculas.',
      ma: 'Matemáticas: cuerpos geométricos, modelos a escala o ilustración de fórmulas de volumen.',
      ek: 'Geografía: modelo de capas de un volcán, de un acuífero o de un barrio urbano.',
      ku: 'Arte / Alemán: modelo de arquitectura o de escenografía para una escena.',
    },
    tools: [
      'materiales cotidianos sencillos / cartón (asegurar la igualdad de oportunidades)',
      'esbozo de construcción y de funcionamiento rotulado',
      'opcionalmente software de diseño 3D',
    ],
    productCriteria: [
      'Traducción disciplinariamente correcta de los rasgos estructurales o funcionales centrales',
      'Esbozo de planificación expresivo con leyenda clara',
      'Realización práctica e ilustrativa (sin valorar piezas caras compradas)',
      'Reflexión diferenciada de los límites del modelo en la presentación',
    ],
    fbgCustomCriteria: [
      { id: 'pic_modl_modellkritik', label: 'reflexión crítica de la capacidad de afirmación y de los límites del propio modelo' },
    ],
  },
  rol: {
    title: 'Juegos de rol y simulaciones',
    shortDescription:
      'En un juego de simulación, una negociación o una simulación cotidiana, el alumnado representa intereses propios de cada actor con fundamento disciplinar y evalúa después el desarrollo y los compromisos.',
    mediaCompetence: 'Comunicar y cooperar',
    taskDu:
      'Prepara tu rol para la simulación sobre {T} en una ficha de rol escrita (objetivos, argumentos disciplinares, líneas rojas, posibles compromisos). Defiende tu posición activamente en la negociación y reflexiona después, por escrito o oralmente, el resultado alcanzado en comparación con la realidad.',
    taskSie:
      'Elaboren para su rol de actor en el juego de simulación sobre {T} un documento de estrategia (situación de intereses, argumentos, opciones de acción, líneas de compromiso). Actúen de forma coherente con el rol en la fase de negociación y analicen después el desarrollo, las relaciones de poder y la relación con la realidad.',
    variants:
      'Sesión municipal, conferencia climática de la ONU, negociación colectiva, consejo de crisis histórico o juicio; en lenguas extranjeras: situaciones comunicativas cotidianas y conversaciones de resolución de conflictos.',
    steps: [
      'Introducir el escenario de partida, el objeto del conflicto, las reglas del procedimiento y los roles de los actores.',
      'Preparación del rol: elaborar por escrito en la ficha de rol los intereses, los datos / hechos y la estrategia de negociación.',
      'Realización de la simulación con fases claras (declaraciones iniciales, negociación informal, votación / decisión).',
      '«Salida del rol» deliberada (salir del personaje): separar la posición representada de la propia persona.',
      'Evaluación y reflexión: ¿por qué se produjo este resultado y en qué se diferencia la simulación de la realidad?',
    ],
    example:
      'Política y Economía, curso 9: juego de simulación de una sesión municipal sobre la designación de un área industrial frente a un área de protección natural; se entregan la hoja de estrategia y una breve reflexión; se observa la conducción de la negociación.',
    subjectHints: {
      pol: 'Política / Economía: juego de simulación legislativo, de negociación colectiva o municipal para hacer visibles los conflictos de intereses.',
      gesch: 'Historia: situación histórica de decisión (con contraste posterior: ¿cómo ocurrió realmente?).',
      fs: 'Lenguas extranjeras: diálogos de rol (entrevista de trabajo, reclamación, negociación intercultural) en la lengua meta.',
      we: 'Religión / Valores y Normas: simulación de un comité de ética sobre casos de ética médica o tecnológica.',
    },
    tools: [
      'material de escenario y ficha de rol / de estrategia escrita',
      'placas de nombre / de rol para separar claramente a la persona del rol',
    ],
    productCriteria: [
      'Preparación escrita del rol fundamentada con argumentos correctos',
      'Conducción de la negociación creíble, coherente con el rol y respetuosa',
      'Capacidad de reacción ante las propuestas de otros grupos de actores',
      'Reflexión diferenciada del resultado de la simulación y de sus límites respecto a la realidad',
    ],
  },};
