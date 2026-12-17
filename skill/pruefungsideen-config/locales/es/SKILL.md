---
name: pruefungsideen-config
description: Crea o valida archivos de proyecto .pruefungsideen (versión de esquema 2) para PruefungsideenCreator, para que el profesorado o herramientas de IA externas puedan importar planificaciones de exámenes localmente.
---

# Skill de archivo de proyecto de PruefungsideenCreator

Genera un archivo JSON `.pruefungsideen` válido (`schemaVersion: 2`) que las
personas usuarias puedan importar directamente en `PruefungsideenCreator`
(`https://pic.haak3.de`) mediante `Proyecto` → `Cargar proyecto …` y seguir
editándolo allí.

La aplicación web no tiene conexión directa con la IA; la importación del
JSON o la copia de prompts de IA es la única forma de transferencia. El skill
es neutral respecto a proveedores y funciona con cualquier IA escolar (p. ej.
telli, Fobizz, ChatGPT, Claude o un modelo local), sin vinculación a un
proveedor.

## Cadena de trabajo

1. **Cargar el skill:** copia este skill en la IA escolar o cárgalo como
   archivo `.md`.
2. **Desarrollar la idea:** indica la tarea, el desempeño clave y el
   tratamiento deseado; para el remix de tareas 5×4 utiliza el skill
   `pruefungsideen-ausarbeitung`.
3. **Importar el archivo:** abre el archivo `.pruefungsideen` generado en
   PruefungsideenCreator mediante `Proyecto` → `Cargar proyecto …`.

## Estructura obligatoria (`schemaVersion: 2`)

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Relatos cortos",
    "selectedCompetencyIds": ["de:sek1:0", "de:sek1:1"],
    "selectedK4": ["o", "r"],
    "timeFrame": "2",
    "socialForm": "x",
    "techLevel": "1",
    "aiRole": "K02",
    "sliders": [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    "agileMethods": [],
    "categoryFilter": "all",
    "showAllFormats": false,
    "studentAddress": "du"
  },
  "remix": {
    "originalTask": "",
    "corePerformance": "",
    "coreMoveCode": "",
    "evidenceMoveCode": ""
  },
  "bookmarks": []
}
```

## Valores permitidos

- `schoolForm`: `gs` | `hs` | `rs` | `obs` | `gym` | `igs` | `kgs` | `go` | `fl`
- `subject`: `de` | `ma` | `en` | `fs2` | `la` | `bio` | `ch` | `ph` | `nw` | `ek` | `gesch` | `pol` | `pw` | `wi` | `gl` | `su` | `re` | `wun` | `ku` | `mu` | `ds` | `sp` | `inf` | `tec` | `sem`
- `grade`: número entero `1..13` (adecuado al tipo de centro)
- `selectedK4`: subconjunto de `["o", "l", "r", "k"]` (Comunicación, Colaboración, Creatividad, Pensamiento crítico)
- `timeFrame`: `"1"` (1–2 sesiones) | `"2"` (hasta 2 semanas) | `"3"` (proyecto)
- `socialForm`: `"E"` (individual) | `"G"` (grupo) | `"x"` (abierto)
- `techLevel`: `"0"` (analógico) | `"1"` (tabletas / teléfonos móviles) | `"2"` (ordenadores portátiles / PC)
- `aiRole`: `"K01"` (Sin IA) | `"K02"` (tutora) | `"K03"` (compañera de contraste) | `"K04"` (objeto de estudio)
- `sliders`: array con exactamente 10 números enteros `0..4`
- `agileMethods`: subconjunto de `["kan", "scr", "dt"]`
- `categoryFilter`: `"all"` | `"tx"` | `"fo"` | `"au"` | `"vi"` | `"pj"` | `"pr"`
- `selectedCompetencyIds`: array con hasta 30 IDs de competencias de la forma `"<subject>:<stage>:<index>"` (niveles: `sek1`, `gs`, `go`; por ejemplo `"de:sek1:0"`). Las IDs son lingüísticamente neutras; la app las muestra en el idioma activo.
- `studentAddress`: `"du"` | `"sie"`

## Tratamiento para el alumnado

- `studentAddress: "du"` redacta las consignas para el alumnado en la forma informal (`tú`/`vosotros`).
- `studentAddress: "sie"` redacta las consignas para el alumnado en la forma formal (`usted`).
- El tratamiento del profesorado en la app y en los textos explicativos permanece en la forma informal (`tú`).

## Neutralidad respecto a proveedores

- No nombres productos ni proveedores como requisito; describe las herramientas solo como
  tipos de herramienta (p. ej. «hoja de cálculo»).
- No inventes números de decretos ni direcciones web.
- Para la elaboración de tareas y rúbricas de evaluación remite al skill
  `pruefungsideen-ausarbeitung`.

## Límites y protección de datos

- Tamaño máximo del archivo: `2 MB`.
- Límites de campo: `originalTask` a lo sumo `4000` caracteres, `corePerformance`
  a lo sumo `500` caracteres, códigos de movimiento a lo sumo `16` caracteres.
- No introduzcas datos personales del alumnado en `topic`, `remix` ni `bookmarks`.
- Los archivos no válidos son rechazados por la aplicación web sin pérdida de datos.
