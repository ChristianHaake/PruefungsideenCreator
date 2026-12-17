# Ayuda

## ¿Qué hace PruefungsideenCreator?

`PruefungsideenCreator` ayuda al profesorado, a los equipos didácticos y al alumnado a diseñar directamente en el navegador ideas de examen actuales y formatos de examen orientados a competencias, revisarlos y prepararlos para la práctica escolar.

## Inicio rápido

1. Elige a la izquierda el **tipo de centro**, la **asignatura**, el **curso** y, opcionalmente, las **competencias del currículo**.
2. Define el **horizonte temporal**, la **forma social**, la **tecnología**, el **papel de la IA (`K01`–`K04`)**, el **tratamiento para el alumnado (`tú` / `usted`)** y los **deslizadores**.
3. Comprueba la **indicación normativa** superior, abre las fichas adecuadas de los **33 formatos de examen** y exporta si es necesario una **config v5 lista del generador de ficha de evaluación (`.json`)** para [fbg.haak3.de](https://fbg.haak3.de/).
4. Usa el **remix de tareas 5×4** para reformar localmente una tarea existente o copia un **prompt para la IA escolar** (telli, Fobizz, ChatGPT, Claude: no introduzcas datos personales del alumnado).
5. Recopila tu selección en **favoritos**, expórtala mediante `Exportar` (Markdown `.md`, PDF de impresión, Word `.docx`, LibreOffice `.odt`) o guarda todo el estado mediante `Proyecto` → `Guardar proyecto (.pruefungsideen)`.

## Flujo de trabajo con la IA escolar

En la sección **Habilidades de IA para tu IA escolar**, debajo de esta página, hay dos habilidades disponibles para copiar y descargar: la habilidad de elaboración para el remix de tareas 5×4, la rúbrica de evaluación y borradores `.pruefungsideen` opcionales, así como la habilidad de configuración para archivos de proyecto `.pruefungsideen` válidos.

1. Copia la habilidad o descarga el archivo `.md` y cárgalo en tu IA escolar.
2. Elabora una tarea con tipo de centro, asignatura, curso, tema, papel de la IA y tratamiento (`tú` / `vosotros` o `usted` / `ustedes`).
3. Importa el archivo `.pruefungsideen` generado mediante `Proyecto` → `Cargar proyecto …`.

Las habilidades son archivos de texto estáticos; la aplicación no envía datos a servicios de IA. No introduzcas datos personales del alumnado en herramientas de IA externas.

## Guardar y abrir proyectos

- **Guardado automático:** Los cambios se guardan localmente en el navegador (`localStorage`, clave `pic.project.v1`) para que una recarga accidental no pierda los datos.
- **Copia de seguridad permanente (`Proyecto` → `Guardar proyecto`):** Descarga el proyecto actual como archivo `.pruefungsideen` versionado en tu dispositivo. Usa archivos de proyecto para copias permanentes o para cambiar de dispositivo.
- **Abrir proyecto (`Proyecto` → `Cargar proyecto`):** Lee un archivo de proyecto `.pruefungsideen` o `.json` guardado. La aplicación valida el archivo antes de abrirlo; si está dañado o no es válido, tu trabajo actual permanece intacto. Si ya hay datos introducidos, la aplicación pregunta antes de sobrescribirlos.

## Eliminar datos

Mediante `Proyecto` → `Restablecer` (con diálogo de confirmación) eliminas el borrador actual y el almacenamiento local de este navegador. Los archivos `.pruefungsideen` descargados en tu dispositivo no se ven afectados.

## Dispositivos y archivos compatibles

- Versiones actuales de Chromium/Chrome, Edge, Firefox y Safari (escritorio, tableta y smartphone desde `320` píxeles CSS de ancho).
- Archivos de proyecto en formato `.pruefungsideen` (JSON, versión de esquema `2`; los archivos anteriores de la versión `1` se migran automáticamente al cargarlos) hasta `2 MB` de tamaño.
- En navegación privada o con almacenamiento web bloqueado, la edición funciona durante la sesión abierta; guarda el resultado antes de cerrar la pestaña mediante `Proyecto` → `Guardar proyecto`.

## Comentarios

- [Informar de un error (formulario de Atlassian)](https://haak3.atlassian.net/jira/software/form/69a50efc-0474-445e-8f01-66eb6b747cc1)
- [Proponer una función (formulario de Atlassian)](https://haak3.atlassian.net/jira/software/form/50d4fc51-bff4-4e21-b46e-8fd987b90d24)

Los enlaces de comentarios abren formularios externos de Atlassian en una pestaña nueva. No envíes datos personales del alumnado ni documentos de examen confidenciales.

Para preguntas generales y de privacidad: [apps@haak3.de](mailto:apps@haak3.de).
