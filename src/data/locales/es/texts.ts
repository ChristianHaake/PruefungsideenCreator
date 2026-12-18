import type { TextsOverlay } from '../overlayTypes';

/**
 * Domänen-Textbausteine es (#31/#37). Vollständige spanische Übersetzung
 * der deutschen Kanon-Instanz (catalogTexts.de.ts); alle Platzhalter
 * bleiben wortgleich, \n bleibt Escape-Sequenz.
 */
export const textsOverlay: TextsOverlay = {
  codec: {
    importTooLarge:
      'Importación cancelada: el archivo supera los 2 MB. Elige un archivo de proyecto válido de PruefungsideenCreator.',
    invalidJson:
      'Importación fallida: el archivo no contiene un JSON válido. Tu borrador actual permanece sin cambios.',
    expectedObject: 'Archivo de proyecto no válido: se esperaba un objeto JSON.',
    unknownFormat:
      'Importación cancelada: formato de archivo desconocido. Abre un archivo de PruefungsideenCreator (.pruefungsideen).',
    schemaMissing: 'Archivo de proyecto no válido: falta la versión del esquema.',
    schemaTooNew:
      'Importación cancelada: el archivo utiliza una versión de esquema más reciente ({version}) que esta versión de la app aún no admite.',
    schemaUnknown: 'Archivo de proyecto no válido: versión de esquema desconocida.',
    filtersMissing: 'Archivo de proyecto no válido: falta la sección «filters».',
    invalidEnum: 'Archivo de proyecto no válido: valor no válido para «{label}».',
    gradeRange: 'Archivo de proyecto no válido: el curso debe estar entre 1 y 13.',
    fieldMissing:
      'Archivo de proyecto no válido: falta el campo «{label}» o no es un texto.',
    fieldTooLong:
      'Archivo de proyecto no válido: el campo «{label}» supera el límite de {limit} caracteres.',
    competenciesInvalid:
      'Archivo de proyecto no válido: los ámbitos de competencias son incorrectos.',
    k4Invalid: 'Archivo de proyecto no válido: la selección de 4C es incorrecta.',
    agileInvalid: 'Archivo de proyecto no válido: los métodos ágiles son incorrectos.',
    slidersInvalid:
      'Archivo de proyecto no válido: los valores de los reguladores son incorrectos.',
    bookmarksTooMany:
      'Archivo de proyecto no válido: la lista de favoritos supera los {limit} elementos.',
    bookmarkNotObject: 'Archivo de proyecto no válido: la entrada de favoritos no es un objeto.',
    bookmarkDuplicateId: 'Archivo de proyecto no válido: varias entradas de favoritos comparten el mismo ID.',
    labelSchoolForm: 'Tipo de centro',
    labelSubject: 'Asignatura',
    labelGrade: 'Curso',
    labelTopic: 'Tema',
    labelTime: 'Horizonte temporal',
    labelSocial: 'Forma de trabajo',
    labelTech: 'Tecnología',
    labelAiRole: 'Papel de la IA',
    labelCategory: 'Filtros de categoría',
    labelAddress: 'Tratamiento',
    labelRemixTask: 'Consigna del remix',
    labelCorePerformance: 'Desempeño clave',
    labelCoreMove: 'Movimiento del núcleo',
    labelEvidenceMove: 'Movimiento de evidencia',
    labelBookmarkId: 'ID de favorito',
    labelBookmarkKind: 'Tipo de favorito',
    labelBookmarkTitle: 'Título del favorito',
    labelBookmarkContext: 'Contexto del favorito',
    labelBookmarkText: 'Texto del favorito',
  },
  score: {
    fitHigh: 'Se adapta muy bien a {subject} según el catálogo',
    fitMedium: 'Bien transferible a {subject}',
    fitLow: 'Poco habitual en {subject} (comprobar de forma interdisciplinar)',
    fitNone: 'Casi sin relación directa con {subject}',
    minGrade: 'Recomendado más bien a partir del curso {grade}',
    timeProject: 'Requiere una fase de proyecto más larga',
    timeHours: 'Requiere más de 1–2 sesiones de clase',
    techLaptop: 'Requiere ordenadores portátiles o PC',
    techTablet: 'Requiere tabletas o teléfonos móviles',
    aiActive: 'Requiere un uso activo de la IA (compañera de contraste u objeto de estudio)',
    aiSupport: 'Trabaja con apoyo de la IA',
    roleFit: 'Encaja con el ajuste «{role}»',
    couplingSharpen: 'Reforzar la contribución propia del alumnado con este ajuste de la IA',
    socialGroup: 'Concebido principalmente como formato de grupo',
    socialSingle: 'Concebido principalmente como formato individual',
    k4Promotes: 'Fomenta {labels}',
    competenciesCover: 'Cubre: {labels}',
    competenciesEdge:
      'Los ámbitos de competencias del currículo básico elegidos solo se tocan de forma marginal',
    slidersFit: 'Encaja con tus reguladores: {labels}',
    sliderLabels: [
      'Estructura temporal',
      'Entorno de trabajo',
      'Ayudas',
      'Formatos de producto',
      'Modo de trabajo',
      'Control',
      'Autoorganización',
      'Co-diseño',
      'Métodos',
      'Recorridos de aprendizaje',
      'Sistemas de retroalimentación',
    ],
  },
  coupling: {
    warnAiMandatory:
      'Este formato trabaja deliberadamente con IA – configura a la izquierda al menos «IA como tutora» o «IA como compañera de contraste» o elige un formato sin IA.',
    okSupervised:
      'El ajuste «Sin IA» es viable: el núcleo del rendimiento surge supervisado en presencia o con evidencia en tiempo real. Justifica la limitación ante la clase.',
    hintNoPresence:
      'En fases de trabajo en casa o de proyecto, «Sin IA» sin núcleo presencial es difícil de verificar: sitúa los pasos centrales de elaboración en la clase o añade una breve conversación especializada.',
    warnNoPresence:
      '«Sin IA» sería, en un trabajo sin acompañamiento fuera de la clase, solo una petición: sitúa el núcleo en la presencia o asegura evidencia en tiempo real (coloquio).',
    okBoth:
      'La apertura de la IA queda muy bien asegurada mediante evidencia en tiempo real y de proceso.',
    okSingle: 'La apertura de la IA queda cubierta mediante {evidence}.',
    hintContext:
      'La contribución propia del alumnado depende en gran medida de datos propios o de la acción práctica – añade, con un papel abierto de la IA, estados intermedios o una breve conversación de evaluación.',
    warnOpen:
      'Con la IA abierta, el producto final solo no basta: añade obligatoriamente un breve coloquio (E 01) o estados de elaboración documentados (E 02).',
    decreeOral:
      ' Nota del decreto para este tipo de centro: para sustituir una prueba escrita de aprendizaje se requiere además una presentación oral o una conversación especializada.',
    evidenceOnlyProduct: 'solo E 00 {label}',
  },
  toolkit: {
    constantsHeading: 'Constantes (Aufgaben-Remix 5×4)',
    generalHeading: 'General',
    generalItems: [
      'Entrega puntual',
      'Cumplimiento de las reglas, los formatos y los nombres de archivo acordados',
      'Completitud de la documentación exigida',
      'Referencias de fuentes trazables',
    ],
    productHeading: 'Nivel de producto',
    subjectHeading: 'Nivel de contenido',
    subjectItems: [
      'Profundidad y alcance del tratamiento disciplinar',
      'Transferencia autónoma e incorporación de los términos técnicos adecuados',
      'Relación con el currículo básico: {labels}',
    ],
    languageHeading: 'Uso del lenguaje',
    languageItems: [
      'Corrección lingüística o comprensibilidad',
      'Expresión adecuada al destinatario y a la situación',
      'Estructura del pensamiento coherente (coherencia)',
    ],
    presentationHeading: 'Presentación / Representación / Reflexión',
    presentationOral:
      'Presentación: exposición libre, contacto visual y reacción segura a las preguntas',
    presentationVisual:
      'Representación: diseño claro y adecuado al contenido de la asignatura',
    reflection:
      'Reflexión: análisis honesto de los obstáculos y caminos de solución fundamentados',
    processHeading: 'Documentación del proceso',
    processItems: ['Documentos de planificación y estados intermedios trazables'],
    processAiItems: [
      'Uso de la IA: herramientas utilizadas y prompts importantes nombrados de forma transparente',
      'Reflexión sobre la IA: propuestas de la IA adoptadas y descartadas, fundamentadas críticamente',
    ],
    peerHeading: 'Opcional: retroalimentación entre pares y proceso de equipo',
    peerItems: [
      'Colaboración fiable y reparto justo de las tareas en el equipo',
      'Retroalimentación constructiva y orientada a criterios a los compañeros y compañeras',
    ],
  },
  summary: {
    frame: 'Marco',
    settings: 'Ajustes',
    socialFormLabel: 'Forma de trabajo',
    techLabel: 'Tecnología',
    aiSettingLabel: 'Ajuste de la IA',
    taskLabel: 'Consigna ({address}):',
    variantsLabel: 'Perfil y variantes: {variants}',
    slidersLabel: 'Prioridades de los reguladores: {notes}',
    agileLabel: 'Modo de trabajo ágil',
    flowLabel: 'Desarrollo (¿cómo funciona?):',
    exampleLabel: 'Ejemplo práctico: {example}',
    subjectUseLabel: 'Uso en {subject}: {hint}',
    toolsLabel: 'Tipos de herramienta: {tools}',
    hintLabel: 'Nota: {warning}',
    couplingLabel:
      'Contribución propia del alumnado y control de acoplamiento: {evidence} – {message}',
    toolkitLabel: 'Kit de evaluación:',
    legalLabel: 'Marco legal ({schoolForm}): {description} ({badge})',
    addressInformal: 'tratamiento de tú',
    addressFormal: 'tratamiento de usted',
    sliderPosition: '{title}: más bien «{pole}» ({n}/4)',
  },
  context: {
    gradeShort: 'curso {n}',
    topicSuffix: ' – {topic}',
    taskTopicInformal: 'el tema actual de clase',
    taskTopicFormal: 'el tema actual de clase',
  },
  remix: {
    susceptibilityHigh: 'alta',
    susceptibilityMedium: 'media',
    susceptibilityLow: 'baja',
    stressReasonHigh:
      'La tarea actual apunta principalmente a un producto final acabado sin vinculación al contexto local, sin estados intermedios documentados y sin defensa oral – los modelos de lenguaje actuales resuelven este tipo de tareas normalmente por completo sin una contribución propia del alumnado visible.',
    stressReasonMedium:
      'Se reconocen algunos rasgos de proceso o de presentación, pero el acoplamiento entre el papel de la IA permitido y la contribución propia verificable debería asegurarse de forma vinculante.',
    stressReasonLow:
      'La tarea ya contiene partes de proceso y de tiempo real. El remix refuerza sobre todo el ajuste explícito de la IA y la transparencia de criterios.',
    stressKeywordsOral: [
      'entrevista',
      'coloquio',
      'present',
      'debate',
      'exposición',
      'experimento',
      'clase',
      'supervis',
      'tableau vivant',
    ],
    stressKeywordsProcess: [
      'borrador',
      'revis',
      'parcial',
      'protocolo',
      'medición',
      'patio',
      'encuesta',
      'datos propios',
    ],
    defaultCorePerformance:
      'Juzgar de forma autónoma y con fundamentación disciplinar sobre {subject}, tomar decisiones y defender el propio camino de solución.',
    couplingNoteForbidden:
      'Atención con K 01 («Sin IA»): sin un marco de trabajo presencial supervisado (S 01) o evidencia en tiempo real (E 01), la prohibición de la IA no es verificable fuera del aula.',
    couplingNoteOral:
      'Nota para {schoolForm}: para sustituir una prueba escrita de aprendizaje, el decreto exige además una presentación oral (añade evidencia en tiempo real E 01 / coloquio breve).',
    couplingNoteOk:
      'El ajuste ({settingCode} {settingName}) y el movimiento de evidencia ({evidenceCode} {evidenceName}) se engranan de forma viable.',
    taskInformal:
      'Consigna de partida: {originalTask}\n\nConsigna desarrollada ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Objetivo y criterios: antes de empezar conoces la rúbrica de evaluación del desempeño clave («{corePerformance}»).\n2. Elaboración y regla de IA ({settingName}): {settingDescription} Trabaja según el enfoque «{coreMoveName}» ({coreMoveDescription}).\n3. Retroalimentación intermedia y revisión: busca una retroalimentación sobre tu estado intermedio y anota qué has mejorado a raíz de ella.\n4. Prueba de tu contribución propia ({evidenceMoveName}): {evidenceMoveDescription} Cierra con una breve reflexión sobre tu procedimiento.',
    taskFormal:
      'Consigna de partida: {originalTask}\n\nConsigna desarrollada ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Objetivo y criterios: antes de empezar usted recibe la rúbrica de evaluación del desempeño clave («{corePerformance}»).\n2. Elaboración y regla de IA ({settingName}): {settingDescription} Conduzca su camino de trabajo según el enfoque «{coreMoveName}» ({coreMoveDescription}).\n3. Retroalimentación intermedia y revisión: busque para su estado intermedio una retroalimentación orientada a criterios y documente su revisión.\n4. Prueba de la contribución propia ({evidenceMoveName}): {evidenceMoveDescription} Cierre con una breve reflexión sobre su procedimiento.',
    titlePrefix: 'Remix de la tarea: {task}',
    summaryStress: '1. Prueba de estrés (vulnerabilidad ante la IA: {value}): {reason}',
    summaryCore: '2. Desempeño clave: {core}',
    summaryMovesHeading: '3. Movimientos elegidos (Aufgaben-Remix 5×4):',
    summarySettingMove: '- Ajuste (¿CON QUÉ?): {code} {name} – {description}',
    summaryCoreMoveHeading: '- Movimiento en el núcleo: {code} {name} – {description}',
    summaryEvidenceMoveHeading:
      '- Movimiento en ¿CÓMO DEMOSTRAR?: {code} {name} – {description}',
    summaryCouplingMove: '- Control de acoplamiento: {result} – {note}',
    couplingPassedLabel: 'Aprobado',
    couplingSharpenLabel: 'Se recomienda reforzar',
    summaryRebuiltHeading: '4. Consigna reelaborada (incluidas las 3 constantes):',
    summaryFormats: 'Formatos adecuados del taller: {formats}',
  },
  export: {
    sectionFrame: 'Condiciones marco',
    sectionDecree: 'Nota del decreto',
    sectionFormats: 'Formatos y favoritos',
    formatsEmpty: 'Todavía no hay formatos guardados como favoritos ni recomendados.',
    sectionTasks: 'Consignas (tratamiento de tú y de usted)',
    tasksEmpty: 'Guarda un formato como favorito para exportar consignas.',
    sectionAssessment: 'Kit de evaluación',
    constantsLine: 'Constantes del Aufgaben-Remix 5×4: {constants}',
    sectionBookmarks: 'Otras entradas de favoritos',
    bookmarksEmpty: 'La lista de favoritos no contiene borradores de remix ni de IA.',
    sectionPdca: 'Afianzar en el centro (PDCA)',
    labelSchoolForm: 'Tipo de centro',
    labelGrade: 'Curso',
    labelSubject: 'Asignatura',
    labelTopic: 'Tema',
    topicOpen: 'abierto',
    labelTime: 'Horizonte temporal',
    labelSocial: 'Forma de trabajo',
    labelTech: 'Tecnología',
    labelAi: 'Ajuste de la IA',
    labelAddress: 'Tratamiento',
    labelSliders: 'Reguladores',
    labelAgile: 'Métodos ágiles',
    contextUpdated: 'Contexto actualizado el {date}',
    addressInformal: 'tú',
    addressFormal: 'usted',
    labelContext: 'Marco',
    labelDate: 'Fecha',
    labelDecree: 'Nota del decreto',
    titleFallback: 'Ideas de examen {subject}',
  },
  prompt: {
    topicOpen:
      'todavía abierto – elige un tema típico de este curso según el currículo básico y nómbralo expresamente',
    contextBlock:
      'Contexto ({region}):\n- Tipo de centro: {schoolForm}\n- Curso: {grade}\n- Asignatura: {subject}\n- Tema: {topic}\n- Ámbitos de competencias del currículo básico a evaluar: {competencies}\n- Competencias de futuro (4C): {k4}\n- Condiciones: {conditions}\n- Papel de la IA (ajuste según el Aufgaben-Remix 5×4): {aiRole}\n- Marco legal (versión breve): {legalSummary} {legalDetails}\n- Perfil según el modelo de reguladores: {sliders}\n- Modo de trabajo ágil: {agile}\n\nReglas:\n- {rules}\n- {addressRule}\n- Menciona las herramientas únicamente como tipos de herramienta (p. ej. «programa de edición de audio»), sin nombres comerciales.\n- No inventes números de decretos ni direcciones web.\n- No introduzcas datos personales del alumnado (aviso de protección de datos).',
    rules: 'Responde en español, de forma concreta, colegial y directamente utilizable en clase.',
    addressRuleInformal: 'Formula la consigna directamente al alumnado tratándolo de tú.',
    addressRuleFormal: 'Formula la consigna directamente al alumnado tratándolo de usted.',
    regionNational: 'Baja Sajonia',
    regionOpen: 'suprarregional – estado federado abierto',
    regionScopeNational: 'en Baja Sajonia',
    regionScopeOpen:
      'en la región respectiva de tu estado federado (NDS solo como referencia)',
    competenciesOpen: 'sin especificar – elige las adecuadas: {labels}',
    k4Open: 'sin especificación',
    slidersBalancedFallback: 'equilibrado',
    agileOpen: 'sin especificación',
    formatElaborationTemplate:
      'Eres didacta especializada o especializado en materias con amplia experiencia en formatos de examen orientados al futuro {roleScope}.\nElabora el formato de examen «{formatTitle}» como acreditación alternativa de rendimiento – estructurado en:\n1. ¿Qué es? (2–3 frases)\n2. ¿Cómo funciona? (desarrollo concreto de la clase con fases y tiempo necesario)\n3. Consigna para la clase (80–150 palabras, adaptada a la edad, con una exigencia clara de producto y de proceso)\n4. Diferenciación y apoyo\n5. ¿Dónde se hace visible la contribución propia del alumnado? (acorde al ajuste de la IA)\n6. Evaluación según el kit de evaluación (general, nivel de producto, nivel de contenido, en su caso uso del lenguaje, presentación/representación/reflexión, documentación del proceso, retroalimentación entre pares opcional)\n7. Breve nota sobre el marco legal\n\nDatos básicos del formato:\n- Descripción: {description}\n- Esquema básico del desarrollo: {steps}\n- Ejemplo práctico: {example}\n- Criterios específicos del producto: {criteria}\n- Evidencia y control de acoplamiento: {couplingEvidence} ({couplingMessage})\n\n{contextBlock}',
    remixTemplate:
      'Trabaja según el modelo «Aufgaben-Remix 5×4» (Hauke Pölert, v2.2, CC BY-SA 4.0, sobre la base de Manuel Flick).\nNivel 1 (núcleo didáctico): ¿PARA QUÉ?, ¿QUÉ?, ¿CÓMO?.\nNivel 2 (capa de IA): ¿CON QUÉ? como ajuste obligatorio del papel de la IA y ¿CÓMO DEMOSTRAR? como evidencia de la contribución propia del alumnado.\nConstantes: transparencia de criterios de antemano, transparencia de fuentes/IA en el proceso, contribución propia asegurada con la evidencia adecuada.\nRegla de planificación: un ajuste (¿CON QUÉ?), un movimiento en el núcleo, un movimiento en ¿CÓMO DEMOSTRAR? y un control de acoplamiento (cuanto más abierta la IA, más vinculante la evidencia; K 01 sin marco supervisado es solo una petición).\n\nComponentes:\n{overview}\n\nTarea anterior en su texto original:\n{originalTask}\n\nDesempeño clave (lo que el alumnado debe poder hacer por sí mismo): {corePerformance}\nAjuste predefinido (¿CON QUÉ?): {settingMove}\nMovimiento elegido en el núcleo: {coreMoveCode}\nMovimiento elegido en ¿CÓMO DEMOSTRAR?: {evidenceMoveCode}\nCatálogo de formatos para la clasificación (cita 1–3 formatos adecuados de esta lista): {catalogNames}\n\n{contextBlock}\n\nEstructura tu respuesta en:\n1. Prueba de estrés (vulnerabilidad ante la IA alta/media/baja + cómo resolvería un modelo de lenguaje la tarea anterior)\n2. Desempeño clave en una frase\n3. Aufgaben-Remix (ajuste, movimiento en el núcleo, movimiento en ¿CÓMO DEMOSTRAR? + control de acoplamiento)\n4. Consigna reformulada para la clase (incluidas las tres constantes)\n5. Formatos adecuados y criterios de evaluación',
    newIdeasTemplate:
      'Desarrolla tres formatos de examen alternativos, distintos entre sí y cercanos a la práctica, que en este contexto puedan sustituir una prueba escrita o servir como rendimiento específico de la asignatura.\nAl menos una idea debe ir más allá de formatos clásicos como la conferencia o el póster.\nUtiliza la sistemática: reflexión sobre el objetivo -> dimensión del producto (texto, foto, audio, vídeo, proyecto, presentación) -> perfil -> formulación de la consigna -> evaluación según el kit de evaluación -> evidencia de la contribución propia del alumnado.\n\nNo propongas ninguno de los formatos ya incluidos en el catálogo: {knownFormats}.\n\n{contextBlock}\n\nIndica para cada idea: título, dimensión del producto, breve descripción, consigna concreta, relación con el currículo básico, criterios de evaluación centrales y dónde se hace visible la contribución propia del alumnado.',
    taskPlaceholder: '[Inserta aquí tu tarea anterior]',
    coreOpen: 'todavía sin nombrar – propone una frase clara',
    roleOpen: 'libre',
    coreAuto: 'elige tú mismo el movimiento más adecuado de ¿PARA QUÉ?, ¿QUÉ? o ¿CÓMO?',
    evidenceAuto: 'elige tú mismo el movimiento de evidencia más adecuado',
  },
  fbg: {
    headerName: 'Nombre',
    headerCourse: 'Asignatura / curso',
    headerCourseValue: '{subject} ({schoolForm}, curso {grade})',
    headerFormat: 'Formato de examen',
    headerTopic: 'Tema',
    customCategoryExtra: 'Criterios de producto adicionales: {title}',
    customCategoryProduct: 'Nivel de producto: {title}',
    customCategoryKc: 'Currículo básico {subject}',
  },
  legal: {
    generalNote:
      'Los formatos alternativos pueden utilizarse como rendimiento específico de la asignatura (calificación por la colaboración) o – en el marco del decreto respectivo – como sustituto de las pruebas escritas de aprendizaje. Son determinantes el decreto vigente, el currículo básico y los acuerdos del consejo escolar (§ 34 Abs. 2 Nr. 5 NSchG) y del departamento didáctico (§ 35 Abs. 1 NSchG).',
    allgemein: {
      badge: '{subject}: marco según el derecho de tu estado federado',
      summary:
        'Esta opción es suprarregional: comprueba la orden de formación y examen o el decreto vigente de tu estado federado. Los datos de Baja Sajonia (NDS) en esta app sirven como ejemplo de referencia.',
      details:
        'Si es necesario, elige un tipo de centro de Baja Sajonia para ver directamente las notas de decreto aquí depositadas (RdErl. del MK). Aclara siempre las reglas de sustitución y las especificaciones sobre ayudas e IA contra la versión vigente para tu centro.',
    },
    hsrs: {
      summary:
        'Decretos de principios para Hauptschule, Realschule y Oberschule (RdErl. d. MK v. 18.08.2026, SVBl. S. 487/498/509, en vigor desde el 01.08.2026, Nr. 6.6): las acreditaciones escritas de rendimiento vinculantes pueden sustituirse, por acuerdo del departamento didáctico, por acreditaciones alternativas – ya sea documentadas por escrito o de forma práctica y presentadas oralmente, o como acreditación de rendimiento con ayudas expresamente permitidas (p. ej. investigación en internet o herramientas de IA).',
      details:
        'Decisión por acuerdo del departamento didáctico (Nr. 6.6); también regula las ayudas y las herramientas de IA permitidas. Nota: en las «demás asignaturas» (excepto Música, Arte, Informática y WPK) no es posible la sustitución cuando la asignatura se imparte solo una hora semanal o medio año. El nuevo número total de acreditaciones escritas (Nr. 6.5) se aplica a partir del 01.08.2027.',
      detailsForeignLanguage:
        ' Además, una prueba oral sustituye una acreditación escrita de rendimiento por cada doble año escolar (por acuerdo del departamento didáctico, también por cada año escolar individual).',
      detailsGerman:
        ' A partir del 01.08.2027, también en la asignatura de Alemán una prueba oral sustituye una acreditación escrita de rendimiento por cada doble año escolar (opcionalmente por cada año escolar).',
      badgeSport: 'Educación física: sin acreditaciones escritas de rendimiento (Nr. 6.5)',
      badgeCreative: '{subject}: todas las acreditaciones escritas de rendimiento son sustituibles',
      badgeCoreHalf:
        '{subject}: hasta la mitad sustituible (en el WPK excepto la 2.ª lengua extranjera: todas)',
      badgeOtherHalf: '{subject}: hasta la mitad sustituible (en el WPK: todas)',
    },
    gym: {
      summary:
        'RdErl. «Die Arbeit in den Schuljahrgängen 5 bis 10 des Gymnasiums» v. 01.08.2025 (SVBl. S. 492, Nr. 6.4, 6.6, 6.7): por acuerdo del departamento didáctico (en el marco de los acuerdos del consejo escolar), hasta la mitad de las pruebas escritas de aprendizaje puede sustituirse por una prueba de aprendizaje documentada y presentada oralmente.',
      details:
        'Importante para el Gymnasium (Nr. 6.6): una prueba de aprendizaje sustitutiva debe obligatoriamente documentarse por escrito o de forma práctica Y presentarse oralmente (el decreto del Gymnasium no contiene una cláusula para pruebas sustitutivas puramente escritas con IA u Open Book sin presentación). En las demás asignaturas impartidas solo una hora semanal o medio año no es posible la sustitución (Nr. 6.7).',
      detailsForeignLanguage:
        ' En las lenguas extranjeras modernas, además, una prueba oral sustituye una prueba escrita de aprendizaje por cada doble año escolar (Nr. 6.7).',
      badgeSport: 'Educación física: sin pruebas escritas de aprendizaje (Nr. 6.4)',
      badgeDefault:
        '{subject}: hasta la mitad de las pruebas escritas de aprendizaje sustituible',
    },
    igs: {
      summary:
        'RdErl. «Die Arbeit in den Schuljahrgängen 5 bis 10 der Integrierten Gesamtschule (IGS)» v. 01.08.2026 (SVBl. S. 369, Nr. 7.4, 7.5): por acuerdo del departamento didáctico, las acreditaciones escritas de rendimiento vinculantes pueden sustituirse por alternativas documentadas y presentadas oralmente.',
      details:
        'Según el Nr. 7.5 del decreto de la IGS, la acreditación alternativa debe documentarse por escrito o de forma práctica Y presentarse oralmente. En las demás asignaturas impartidas solo una hora semanal o medio año (excepto Música, Arte, Informática y WPK de 2 horas) no es posible la sustitución.',
      detailsForeignLanguage:
        ' En las lenguas extranjeras modernas, además, una prueba oral sustituye una acreditación escrita de rendimiento por cada doble año escolar.',
      badgeSport: 'Educación física: sin acreditaciones escritas de rendimiento (Nr. 7.4)',
      badgeCreative: '{subject}: todas las acreditaciones escritas de rendimiento son sustituibles',
      badgeDefault: '{subject}: hasta la mitad sustituible (en el WPK de 2 horas: todas)',
    },
    kgs: {
      summary:
        'RdErl. «Die Arbeit in den Schuljahrgängen 5 bis 10 der Kooperativen Gesamtschule (KGS)» v. 01.06.2023 (SVBl. S. 304, 375, Nr. 7.4, 7.6; comprobar localmente posibles modificaciones posteriores): sustitución por pruebas de aprendizaje documentadas y presentadas oralmente según el número de horas semanales.',
      details:
        'Según el Nr. 7.6 del decreto de la KGS pueden sustituirse, por acuerdo del departamento didáctico: en asignaturas de 1 a 2 horas semanales o semestrales (siempre que dos pruebas sean vinculantes), una prueba de aprendizaje; en asignaturas de al menos 3 horas semanales, hasta dos pruebas de aprendizaje por año escolar, mediante una forma documentada por escrito o de forma práctica y presentada oralmente.',
      detailsArt:
        ' En la asignatura de Arte pueden figurar además dos trabajos prácticos con documentación de taller en lugar de dos pruebas escritas de aprendizaje (Nr. 7.4).',
      detailsForeignLanguage:
        ' En las lenguas extranjeras modernas, la prueba oral cuenta por cada doble año escolar ya como una prueba de aprendizaje alternativa (Nr. 7.6).',
      badgeNoWritten: '{subject}: sin pruebas escritas de aprendizaje (Nr. 7.4)',
      badgeDefault: '{subject}: 1 a 2 pruebas de aprendizaje por año escolar sustituibles (Nr. 7.6)',
    },
    gsGerman: {
      badge:
        'Alemán en la Grundschule: otros rendimientos específicos de la asignatura evaluables a partir del curso 3',
      summary:
        'RdErl. «Die Arbeit in der Grundschule» v. 01.07.2024 (SVBl. S. 372) y currículo básico de Alemán en la Grundschule (2025): además de las observaciones en el proceso de aprendizaje, las pruebas de aprendizaje orales, escritas y otros rendimientos específicos de la asignatura sirven para determinar el rendimiento.',
      details:
        'Según el currículo básico de Alemán (2025), en los cursos 3 y 4 se escriben de cuatro a seis pruebas escritas de aprendizaje (cuatro de ellas con «Orthografisch schreiben», escritura ortográfica). Además, cuentan otros rendimientos específicos de la asignatura como la presentación de un libro, la lectura en voz alta, el diario de aprendizaje, el audiolibro o el pódcast. El departamento didáctico fija cantidad, formatos y criterios.',
    },
    gsOther: {
      badge:
        'Grundschule: pruebas de aprendizaje específicas de la asignatura por acuerdo del departamento didáctico',
      summary:
        'RdErl. «Die Arbeit in der Grundschule» v. 01.07.2024 (SVBl. S. 372): en los cursos 1 y 2 la observación directa ocupa el centro; en los cursos 3 y 4 las pruebas de aprendizaje orales, escritas y otras específicas de la asignatura completan la evaluación del rendimiento.',
      details:
        'El departamento didáctico acuerda las formas, el alcance y la evaluación de las pruebas de aprendizaje sobre la base de los currículos básicos.',
    },
    go: {
      badge:
        'Oberstufe: pruebas escritas según VO-GO / EB-VO-GO y rendimientos de colaboración',
      summary:
        'En la fase introductoria y de cualificación, las pruebas escritas están reguladas de forma vinculante por la VO-GO y la EB-VO-GO. Los formatos de examen alternativos son adecuados sobre todo como colaboración en la clase, para el Seminarfach (trabajo escrito/presentación) y como preparación para el examen de presentación y la Besondere Lernleistung (BLL).',
      details:
        'Para posibles formatos sustitutivos de pruebas escritas (p. ej. pruebas orales en lenguas extranjeras modernas o desarrollos actuales de la orden de la Oberstufe), comprueba siempre la versión vigente de la VO-GO / EB-VO-GO.',
    },
    fl: {
      badge:
        'Förderschwerpunkt Lernen: pruebas de aprendizaje orientadas a la acción por acuerdo del departamento didáctico',
      summary:
        'La enseñanza en el Förderschwerpunkt Lernen se orienta por los currículos básicos de la Grundschule y la Hauptschule, teniendo en cuenta los requisitos individuales de aprendizaje y los planes de apoyo.',
      details:
        'El departamento didáctico coordina las formas y los criterios de las pruebas de aprendizaje; los formatos prácticos, orales y multimediales son especialmente adecuados. Nota: con apoyo pedagógico especial con el mismo objetivo de aprendizaje rigen los decretos del ciclo formativo respectivo; los centros de formación profesional (BBS, § 35a NSchG) no están recogidos en esta panorámica.',
    },
  },
};
