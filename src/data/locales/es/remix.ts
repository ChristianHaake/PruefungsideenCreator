import type { RemixOverlay } from '../overlayTypes';

/**
 * Remix-Overlay es (#34): 5×4-Aufgaben-Remix, Konstanten, Rahmenoptionen,
 * KI-Rollen, Evidenzen, Agile Methoden, Rechtstexte, PDCA und Glossar.
 * Die Kurznamen der Dimensionen/Zuege, die Konstanten und die
 * Schieberegler-Pole sind wortgleich mit docs/terminology-es.md
 * (Paritaet Overlay ⇄ Skill).
 */
export const remixOverlay: RemixOverlay = {
  k4Labels: {
    o: 'Comunicación',
    l: 'Colaboración',
    r: 'Creatividad',
    k: 'Pensamiento crítico',
  },
  formatCategories: {
    tx: 'Productos textuales',
    fo: 'Productos fotográficos',
    au: 'Productos de audio',
    vi: 'Productos de vídeo',
    pj: 'Proyectos',
    pr: 'Formas de presentación y representación',
  },
  timeOptions: {
    '1': '1–2 sesiones',
    '2': 'hasta 2 semanas',
    '3': 'proyecto',
  },
  socialOptions: {
    E: 'individual',
    G: 'grupo',
    x: 'abierto',
  },
  techOptions: {
    '0': 'analógico',
    '1': 'tabletas / teléfonos móviles',
    '2': 'ordenadores portátiles / PC',
  },
  aiRoles: {
    K01: {
      label: 'Sin IA',
      description:
        'Una limitación deliberada y justificada para desarrollar competencias. Sin un marco supervisado o evidencia en tiempo real/de proceso, una prohibición sigue siendo una simple petición.',
    },
    K02: {
      label: 'IA como tutora',
      description:
        'La IA ofrece indicaciones, explicaciones o retroalimentación en fases de trabajo claramente definidas; el propio pensamiento y la revisión permanecen visibles.',
    },
    K03: {
      label: 'IA como compañera de contraste',
      description:
        'La IA aporta contraargumentos, cambios de perspectiva o pruebas de contraste con los que el alumnado afina su propio juicio.',
    },
    K04: {
      label: 'IA como objeto de estudio',
      description:
        'Un resultado de la IA se examina en sí mismo desde la asignatura, se contrasta con fuentes, se revisa en busca de errores y se contextualiza.',
    },
  },
  evidenceLabels: {
    E00: 'Evidencia de producto',
    E01: 'Evidencia en tiempo real',
    E02: 'Evidencia de proceso',
    E03: 'Evidencia de contexto',
    E04: 'Evidencia encarnada',
  },
  remixConstants: [
    'Transparencia de criterios: el objetivo de aprendizaje y los criterios de evaluación están abiertos antes de empezar.',
    'Transparencia de fuentes/IA: se revelan las fuentes y herramientas de IA permitidas y utilizadas.',
    'Contribución propia: la contribución verificable del alumnado queda asegurada con la evidencia adecuada.',
  ],
  remixDimensions: {
    Z: {
      title: '¿PARA QUÉ? Finalidad',
      moves: {
        'Z 01': {
          name: 'Explorar',
          description: 'Explorar lo nuevo, activar conocimientos previos y formar primeros enfoques propios.',
        },
        'Z 02': {
          name: 'Practicar y consolidar',
          description: 'Consolidar lo comprendido – con esfuerzo productivo en lugar de atajos.',
        },
        'Z 03': {
          name: 'Aplicar y profundizar',
          description: 'Utilizar los conocimientos de forma autónoma en contextos más complejos y significativos.',
        },
        'Z 04': {
          name: 'Demostrar',
          description: 'Mostrar lo que se sabe hacer – como evaluación con criterios revelados de antemano.',
        },
      },
    },
    D: {
      title: '¿QUÉ? Desempeño intelectual',
      moves: {
        'D 01': {
          name: 'Juzgar y tomar posición',
          description: 'Elegir criterios, sopesar, examinar contraargumentos y formarse un juicio fundamentado.',
        },
        'D 02': {
          name: 'Conducir el proceso',
          description: 'Planificar, revisar, registrar y justificar las decisiones intermedias.',
        },
        'D 03': {
          name: 'Transferir y relacionar',
          description: 'Transferir a situaciones nuevas y desconocidas y pensar en varios pasos.',
        },
        'D 04': {
          name: 'Explicar y guiar',
          description: 'Presentar lo comprendido de forma adecuada al destinatario y reaccionar a preguntas.',
        },
      },
    },
    S: {
      title: '¿CÓMO? Marco de trabajo',
      moves: {
        'S 01': {
          name: 'Supervisado y acompañado',
          description: 'El núcleo del trabajo surge en presencia; las ayudas autorizadas están claramente definidas.',
        },
        'S 02': {
          name: 'Cooperativo con responsabilidad individual',
          description: 'Primero solo, luego en intercambio – cada contribución individual queda trazable.',
        },
        'S 03': {
          name: 'Vinculado al contexto y al lugar',
          description: 'Datos de medición propios, referencias locales en el entorno escolar o interlocutores reales.',
        },
        'S 04': {
          name: 'Escalonado en el tiempo',
          description: 'Varias fases con reglas de ayudas distintas en lugar de una gran entrega final.',
        },
      },
    },
    K: {
      title: '¿CON QUÉ? Papel de la IA (ajuste)',
      moves: {
        'K 01': {
          name: 'Sin IA – limitación justificada',
          description: 'Una limitación deliberada para desarrollar competencias; la justificación se hace transparente.',
        },
        'K 02': {
          name: 'IA como tutora',
          description: 'Indicaciones, explicaciones y retroalimentación en fases claramente nombradas y con barreras de seguridad.',
        },
        'K 03': {
          name: 'IA como compañera de contraste',
          description: 'Contraargumentos, cambios de perspectiva y pruebas de contraste para el pensamiento propio.',
        },
        'K 04': {
          name: 'IA como objeto de estudio',
          description: 'El producto de la IA se examina, compara y valora críticamente en el fondo.',
        },
      },
    },
    E: {
      title: '¿CÓMO DEMOSTRAR? Evidencia de la contribución',
      moves: {
        'E 01': {
          name: 'Evidencia en tiempo real',
          description: 'La actuación surge en el momento (p. ej. coloquio, debate, presentación) y resiste preguntas.',
        },
        'E 02': {
          name: 'Evidencia de proceso',
          description: 'Resultados intermedios, versiones de borrador y decisiones de revisión fundamentadas.',
        },
        'E 03': {
          name: 'Evidencia de contexto',
          description: 'Encuestas propias, referencias locales o materiales didácticos que los modelos de lenguaje no conocen.',
        },
        'E 04': {
          name: 'Evidencia encarnada',
          description: 'La actuación está ligada directamente a la persona, a su propia voz, a la experimentación práctica o a un objeto construido.',
        },
      },
    },
  },
  sliderDimensions: {
    0: {
      title: 'Estructura temporal',
      leftPole: 'Tiempos de trabajo fijos',
      rightPole: 'Ventanas temporales e hitos flexibles',
    },
    1: {
      title: 'Entorno de trabajo',
      leftPole: 'Aula',
      rightPole: 'Entornos de trabajo híbridos',
    },
    2: {
      title: 'Ayudas',
      leftPole: 'Sin ayudas o limitadas',
      rightPole: 'Herramientas digitales ampliadas, IA incluida',
    },
    3: {
      title: 'Formatos de producto',
      leftPole: 'Productos textuales estandarizados',
      rightPole: 'Resultados multimodales',
    },
    4: {
      title: 'Modo de trabajo',
      leftPole: 'Trabajo individual',
      rightPole: 'Equipos colaborativos, métodos ágiles',
    },
    5: {
      title: 'Supervisión y control',
      leftPole: 'Control estricto del docente',
      rightPole: 'Autoorganización con puntos de control',
    },
    6: {
      title: 'Estructuración',
      leftPole: 'Estructura de tarea impuesta',
      rightPole: 'Alumnado como co-diseñador',
    },
    7: {
      title: 'Métodos',
      leftPole: 'Métodos analógicos',
      rightPole: 'Métodos digitales e híbridos',
    },
    8: {
      title: 'Recorridos de aprendizaje',
      leftPole: 'Tareas idénticas para todos',
      rightPole: 'Recorridos diferenciados con ciclos de retroalimentación',
    },
    9: {
      title: 'Sistemas de retroalimentación',
      leftPole: 'Retroalimentación centrada en el docente',
      rightPole: 'Evaluación entre pares, autoevaluación y docente',
    },
  },
  agileMethods: {
    kan: {
      label: 'Tablero Kanban',
      description:
        'Desglosar las tareas en pequeños paquetes de trabajo y gestionarlas de forma visible en un tablero (por hacer – en curso – hecho); el tablero puede formar parte de la documentación del proceso.',
    },
    scr: {
      label: 'EduScrum',
      description:
        'Los equipos trabajan con funciones claras en etapas breves (sprints) sobre resultados intermedios, obtienen retroalimentación de revisión y de pares y planifican el siguiente paso.',
    },
    dt: {
      label: 'Design thinking',
      description:
        'Comprender, observar, definir el problema, desarrollar ideas, construir y probar un prototipo; el camino iterativo hacia la solución se integra en la evaluación.',
    },
  },
  legalCategoryDescriptions: {
    dp: 'Documentado por escrito o mediante trabajo práctico y presentado oralmente: cumple la fórmula estándar para las acreditaciones alternativas de rendimiento.',
    hm: 'Acreditación de rendimiento con ayudas expresamente permitidas (búsquedas en internet / herramientas de IA): directamente admisible en Hauptschule/Realschule/ObS; en el Gymnasium, en la IGS y en la KGS, para un reemplazo, acoplarla además a una presentación oral o a una conversación especializada.',
    sc: 'Acreditación escrita de rendimiento con una cultura de tareas evolucionada: según acuerdo del departamento didáctico, suele poder utilizarse directamente como prueba escrita.',
    mu: 'Énfasis en el rendimiento oral / dialógico: para el reemplazo de trabajos escritos, documentar por escrito la preparación, un guion de tesis o la reflexión.',
    pr: 'Énfasis en el rendimiento práctico de la asignatura: documentar el proceso de trabajo (acta, fotos, bocetos) y explicar oralmente como reemplazo de una prueba escrita.',
  },
  pdcaSteps: [
    {
      phase: 'Plan',
      text: 'Aclarar los objetivos en el departamento didáctico, elegir un curso o un año piloto y acordar criterios comunes a partir del kit de evaluación.',
    },
    {
      phase: 'Do',
      text: 'Probar el formato en un marco manejable; informar a tiempo al alumnado y a las personas responsables legales sobre el procedimiento, las ayudas y los criterios.',
    },
    {
      phase: 'Check',
      text: 'Evaluar en común: ¿dónde quedó bien visible la contribución propia, dónde el esfuerzo fue demasiado alto? Incluir las retroalimentaciones del alumnado.',
    },
    {
      phase: 'Act',
      text: 'Refinar las consignas y el esquema de evaluación, fijarlos en el plan de trabajo del centro y transferirlos paso a paso a más cursos.',
    },
  ],
  glossary: {
    echtzeit: {
      term: 'Evidencia en tiempo real (E 01)',
      aliases: ['Evidencia en tiempo real', 'E 01 Evidencia en tiempo real'],
      definition:
        'El rendimiento surge en directo durante la clase o resiste preguntas espontáneas, por ejemplo en una breve conversación especializada, un debate o una presentación moderada.',
    },
    prozessev: {
      term: 'Evidencia de proceso (E 02)',
      aliases: ['Evidencia de proceso', 'E 02 Evidencia de proceso'],
      definition:
        'La contribución propia se manifiesta en el camino de trabajo documentado: bocetos, estados de borrador, historiales de versiones y revisiones justificadas cuentan.',
    },
    kontextev: {
      term: 'Evidencia de contexto (E 03)',
      aliases: ['Evidencia de contexto', 'E 03 Evidencia de contexto'],
      definition:
        'La tarea se apoya en material que ningún modelo de lenguaje conoce de antemano: mediciones propias, exploraciones locales en el entorno escolar o materiales concretos de la clase.',
    },
    verkev: {
      term: 'Evidencia encarnada (E 04)',
      aliases: ['Evidencia encarnada', 'E 04 Evidencia encarnada'],
      definition:
        'El rendimiento está ligado directamente a la persona: a su propia voz (pódcast, radioteatro), a su experimentación práctica o a un objeto construido.',
    },
    produktev: {
      term: 'Evidencia de producto (E 00)',
      aliases: ['Evidencia de producto', 'E 00 Evidencia de producto'],
      definition:
        'Solo se evalúa el resultado final entregado. En cuanto hay herramientas de IA disponibles, un producto final elaborado en casa sin acompañamiento apenas demuestra ya la contribución propia.',
    },
    eigen: {
      term: 'Contribución propia',
      aliases: ['Contribución propia'],
      definition:
        'Lo que el alumnado ha pensado, comprobado, decidido y diseñado por sí mismo, en contraste con los resultados de herramientas aceptados sin reflexión.',
    },
    setzung: {
      term: 'Ajuste de la IA (¿CON QUÉ?)',
      aliases: ['Ajuste de la IA', 'ajuste'],
      definition:
        'Tu declaración vinculante y justificada antes de empezar a trabajar sobre qué papel desempeña la IA en esta tarea: desde «Sin IA» (K 01) hasta «IA como objeto de estudio» (K 04).',
    },
    kopplung: {
      term: 'Control de acoplamiento',
      aliases: ['Control de acoplamiento', 'acoplamiento'],
      definition:
        'Regla guía del remix de tareas 5×4: cuanto más abiertamente se permita usar la IA, más sólida debe ser la forma de evidencia (tiempo real, proceso, contexto, encarnación) que haga visible la contribución propia.',
    },
    kern: {
      term: 'Desempeño clave',
      aliases: ['Desempeño clave'],
      definition:
        'Formulado en una frase: ¿qué desempeño intelectual o práctico de la asignatura debe lograr el alumnado por sí mismo, sin que ninguna herramienta se lo quite?',
    },
    stress: {
      term: 'Prueba de estrés',
      aliases: ['Prueba de estrés', 'prueba de estrés'],
      definition:
        'Introduces a título de prueba una tarea planificada en un modelo de lenguaje. Si lo resuelve a buen nivel sin el contexto de la clase, la tarea necesita una remodelación.',
    },
    konst: {
      term: 'Constantes (remix 5×4)',
      aliases: ['Constantes'],
      definition:
        'Tres principios que rigen en cada tarea de evaluación actual: transparencia de criterios de antemano, transparencia de fuentes/IA en el proceso y una contribución propia asegurada.',
    },
    ziel: {
      term: 'Transparencia de criterios',
      aliases: ['Transparencia de criterios', 'transparencia de objetivos'],
      definition:
        'El alumnado conoce el objetivo de aprendizaje y los criterios de evaluación antes de empezar la fase de trabajo.',
    },
    rueck: {
      term: 'Transparencia de fuentes/IA',
      aliases: ['Transparencia de fuentes/IA'],
      definition:
        'La tarea revela qué fuentes y herramientas de IA están permitidas; las ayudas utilizadas se hacen visibles en el proceso.',
    },
    tutor: {
      term: 'IA como tutora (K 02)',
      aliases: ['IA como tutora'],
      definition:
        'La IA explica conceptos, hace preguntas de contraste o da retroalimentación orientada a criterios sobre un borrador propio, pero no escribe el producto final.',
    },
    sparring: {
      term: 'IA como compañera de contraste (K 03)',
      aliases: ['IA como compañera de contraste', 'compañera de contraste'],
      definition:
        'La IA aporta contraargumentos, perspectivas alternativas o diálogos de roles con los que el alumnado afina su propia argumentación.',
    },
    gegenstand: {
      term: 'IA como objeto de estudio (K 04)',
      aliases: ['IA como objeto de estudio'],
      definition:
        'Un texto generado por IA, un código o un borrador de imagen se revisa desde la asignatura, se compara con fuentes fiables y se corrige.',
    },
    remix: {
      term: 'Remix de tareas 5×4',
      aliases: ['Aufgaben-Remix 5×4', 'Remix de tareas', 'remix 5×4'],
      definition:
        'Modelo de planificación de Hauke Pölert (CC BY-SA 4.0, sobre la base del modelo 3×3 de Manuel Flick) que acopla el núcleo didáctico (¿PARA QUÉ?, ¿QUÉ?, ¿CÓMO?) con el ajuste de la IA (¿CON QUÉ?) y la evidencia (¿CÓMO DEMOSTRAR?).',
    },
    '4k': {
      term: 'Competencias de futuro (4C)',
      aliases: ['Competencias de futuro', '4C'],
      definition:
        'Comunicación, colaboración, creatividad y pensamiento crítico como competencias clave transversales de los formatos actuales de aprendizaje y evaluación.',
    },
    kc: {
      term: 'Currículo básico (KC)',
      aliases: ['currículo básico', 'Currículo básico', 'KC'],
      definition:
        'Plan de estudios vinculante de una asignatura con competencias relacionadas con el proceso y con el contenido. En Baja Sajonia: currículo básico en cuvo.nibis.de; otros Länder utilizan sus propios planes de estudios.',
    },
    wpk: {
      term: 'WPK',
      aliases: ['WPK'],
      definition:
        'Abreviatura del centro para los cursos en los que el decreto solo permite sustituir de forma limitada la prueba escrita — por ejemplo con una o dos horas semanales de clase. La abreviatura procede de los textos del decreto.',
    },
    afb: {
      term: 'Niveles de exigencia (I–III)',
      aliases: ['Niveles de exigencia', 'niveles de exigencia'],
      definition:
        'Tres niveles cognitivos de exigencia: I reproducción, II reorganización y transferencia a lo conocido, III reflexión, resolución de problemas y juicio propio.',
    },
    prodd: {
      term: 'Dimensión de producto',
      aliases: ['Dimensión de producto'],
      definition:
        'La forma básica, mediática o centrada en la acción, del certificado de rendimiento: texto, foto, audio, vídeo, proyecto o presentación/representación.',
    },
    auspr: {
      term: 'Configuración',
      aliases: ['Configuración'],
      definition:
        'La concreta organización de un formato: forma de trabajo, horizonte temporal, ayudas, grado de autoorganización y vías de retroalimentación.',
    },
    schieb: {
      term: 'Modelo de reguladores',
      aliases: ['Modelo de reguladores', 'reguladores'],
      definition:
        'Diez dimensiones de planificación (Haake & Hegermann 2025, según Krommer) con las que ajustas lo guiada u abierta y multimodal que se diseña una tarea de evaluación.',
    },
    bbk: {
      term: 'Kit de evaluación',
      aliases: ['Kit de evaluación'],
      definition:
        'Sistema modular de criterios (compatible con el generador de hojas de retroalimentación): general, nivel del producto, nivel del contenido, uso de la lengua, presentación/representación, reflexión, documentación del proceso y retroalimentación entre pares.',
    },
    prozdok: {
      term: 'Documentación del proceso',
      aliases: ['Documentación del proceso'],
      definition:
        'Justificante acompañante del camino de trabajo: notas de planificación, selección de fuentes, estados intermedios, revisiones y, en su caso, prompts de IA utilizados.',
    },
    peer: {
      term: 'Retroalimentación entre pares',
      aliases: ['Retroalimentación entre pares', 'retroalimentación de pares'],
      definition:
        'Retroalimentación orientada a criterios entre compañeros durante una fase de revisión.',
    },
    kolloq: {
      term: 'Coloquio / conversación especializada',
      aliases: ['Coloquio', 'conversación especializada'],
      definition:
        'Breve conversación de examen estructurada (p. ej. de 5 a 10 minutos) en la que el alumnado explica las decisiones de su producto y responde a preguntas de transferencia (E 01 evidencia en tiempo real).',
    },
    sprechp: {
      term: 'Examen oral',
      aliases: ['Examen oral', 'prueba oral'],
      definition:
        'Prueba oral de comunicación vinculante (en lenguas extranjeras modernas y, a partir del 01.08.2027, también en Alemán en la Hauptschule/Realschule/ObS) que reemplaza una acreditación escrita de rendimiento.',
    },
    fk: {
      term: 'Departamento didáctico',
      aliases: ['Departamento didáctico', 'departamento'],
      definition:
        'Conferencia del profesorado de una asignatura; decide el empleo y la evaluación de acreditaciones alternativas de rendimiento en el marco del consejo escolar. En Baja Sajonia: § 34/35 NSchG.',
    },
    erlass: {
      term: 'Decreto marco',
      aliases: ['Decreto marco', 'decreto'],
      definition:
        'Decreto circular del Ministerio de Cultura de Baja Sajonia sobre el trabajo en el tipo de centro correspondiente; regula entre otras cosas el número y la reemplazabilidad de las pruebas escritas.',
    },
    mk: {
      term: 'Marco de orientación para la educación mediática',
      aliases: ['Marco de orientación para la educación mediática', 'competencia mediática'],
      definition:
        'Cuadro de competencias de Baja Sajonia con seis ámbitos (entre otros: buscar y procesar, comunicar y cooperar, producir y presentar, analizar y reflexionar, resolver problemas y actuar).',
    },
  },
};
